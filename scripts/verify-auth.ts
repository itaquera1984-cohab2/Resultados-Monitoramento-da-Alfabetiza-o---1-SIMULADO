// Testes do controle de acesso (auth/access.ts). Senhas e segredos são gerados na hora, só para o teste.
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { createSessionToken, handleRequest, readConfig, SESSION_COOKIE, SESSION_TTL_SECONDS, verifyPassword } from '../auth/access.ts';
import { makeHash } from './auth-hash.mjs';

const ORIGIN = 'https://exemplo.vercel.app';
const senha = randomBytes(12).toString('base64url');
const secret = randomBytes(32).toString('base64url');
const env = { AUTH_USERS: JSON.stringify([{ usuario: 'Maria.Teste', hash: makeHash(senha) }]), AUTH_SECRET: secret };
const html = { accept: 'text/html,application/xhtml+xml' };

const get = (path: string, headers: Record<string, string> = {}, e: Record<string, string | undefined> = env, now?: number) =>
  handleRequest(new Request(ORIGIN + path, { headers }), e, now);
const login = (fields: Record<string, string>, headers: Record<string, string> = { origin: ORIGIN }) =>
  handleRequest(new Request(ORIGIN + '/__login', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded', ...headers },
    body: new URLSearchParams(fields).toString(),
  }), env);
const passes = (r: Response) => r.headers.get('x-middleware-next') === '1';
const cookieOf = (r: Response) => (r.headers.get('set-cookie') ?? '').split(';')[0];

// Hash gerado pelo script (Node) é aceito pela verificação (Web Crypto) e só com a senha certa.
assert.equal(await verifyPassword(senha, makeHash(senha)), true);
assert.equal(await verifyPassword(senha + 'x', makeHash(senha)), false);
assert.equal(await verifyPassword(senha, 'pbkdf2-sha256$abc$$'), false);

// Falha fechada: sem configuração ou com configuração inválida, nada é entregue.
for (const bad of [{}, { ...env, AUTH_SECRET: 'curto' }, { ...env, AUTH_USERS: '[]' }, { ...env, AUTH_USERS: 'não é json' }, { ...env, AUTH_USERS: '[{"usuario":"a","hash":"texto-puro"}]' }]) {
  assert.equal(readConfig(bad), null);
  const r = await get('/', html, bad);
  assert.equal(r.status, 503);
  assert.equal(passes(r), false);
}

// Sem login: página pede login; arquivos de dados e /api respondem 401 sem conteúdo.
let r = await get('/turmas?ano=2', html);
assert.equal(r.status, 401);
const page = await r.text();
assert.match(page, /<form method="post" action="\/__login"/);
assert.match(page, /<label for="usuario">Usuário<\/label>/);
assert.match(page, /<label for="senha">Senha<\/label>/);
assert.match(page, /name="next" value="\/turmas\?ano=2"/);
for (const path of ['/assets/index-abc.js', '/api/gemini/insights', '/favicon.ico']) {
  r = await get(path);
  assert.equal(r.status, 401, path);
  assert.equal(await r.text(), 'Não autenticado.');
}
assert.equal((await handleRequest(new Request(ORIGIN + '/api/gemini/insights', { method: 'POST', body: '{}' }), env)).status, 401);

// Login errado (senha errada, usuário inexistente, senha vazia).
for (const fields of [{ usuario: 'maria.teste', senha: senha + '!' }, { usuario: 'outra.pessoa', senha }, { usuario: 'maria.teste', senha: '' }]) {
  r = await login({ ...fields, next: '/' });
  assert.equal(r.status, 401);
  assert.equal(r.headers.get('set-cookie'), null);
  assert.match(await r.text(), /role="alert">Usuário ou senha incorretos\./);
}

// Envio de outra origem é recusado.
assert.equal((await login({ usuario: 'maria.teste', senha }, { origin: 'https://site-malicioso.example' })).status, 403);
assert.equal((await login({ usuario: 'maria.teste', senha }, { origin: 'null' })).status, 403);
// A página de login não pode usar "no-referrer": o navegador mandaria `Origin: null` e o login falharia.
assert.equal((await get('/', html)).headers.get('referrer-policy'), 'same-origin');
// Atrás de proxy, a origem pública vem do cabeçalho Host.
assert.equal((await handleRequest(new Request('http://interno.local/__login', {
  method: 'POST',
  headers: { 'content-type': 'application/x-www-form-urlencoded', origin: ORIGIN, host: new URL(ORIGIN).host },
  body: new URLSearchParams({ usuario: 'maria.teste', senha, next: '/' }).toString(),
}), env)).status, 303);

// Login certo (usuário sem diferenciar maiúsculas) → cookie seguro e volta para a página pedida.
r = await login({ usuario: ' MARIA.teste ', senha, next: '/turmas?ano=2' });
assert.equal(r.status, 303);
assert.equal(r.headers.get('location'), '/turmas?ano=2');
const setCookie = r.headers.get('set-cookie') ?? '';
for (const flag of ['HttpOnly', 'Secure', 'SameSite=Lax', 'Path=/', `Max-Age=${SESSION_TTL_SECONDS}`]) assert.ok(setCookie.includes(flag), flag);
assert.ok(setCookie.startsWith(`${SESSION_COOKIE}=`));
const cookie = cookieOf(r);

// Com sessão: tudo passa.
for (const path of ['/', '/assets/index-abc.js', '/api/gemini/insights']) assert.equal(passes(await get(path, { cookie: `outro=1; ${cookie}` })), true, path);

// Redirecionamento só para caminhos do próprio site.
for (const next of ['//site-malicioso.example', 'https://site-malicioso.example', '/\\site-malicioso.example', '/__logout']) {
  assert.equal((await login({ usuario: 'maria.teste', senha, next })).headers.get('location'), '/', next);
}

// Cookie adulterado, de outro segredo, expirado ou de usuário removido → volta a pedir login.
const value = cookie.slice(SESSION_COOKIE.length + 1);
const [payload, sig] = value.split('.');
const forged = Buffer.from(JSON.stringify({ u: 'maria.teste', exp: 9999999999 })).toString('base64url');
const now = Date.now();
const cases: Record<string, [string, Record<string, string | undefined>, number?]> = {
  'payload trocado': [`${forged}.${sig}`, env],
  'assinatura alterada': [`${payload}.${sig.slice(0, -2)}AA`, env],
  'sem assinatura': [payload, env],
  'outro segredo': [await createSessionToken('maria.teste', randomBytes(32).toString('base64url')), env],
  'expirado': [value, env, now + (SESSION_TTL_SECONDS + 60) * 1000],
  'usuário removido': [value, { ...env, AUTH_USERS: JSON.stringify([{ usuario: 'outra.pessoa', hash: makeHash(senha) }]) }],
};
for (const [name, [token, e, at]] of Object.entries(cases)) {
  const res = await get('/assets/index-abc.js', { cookie: `${SESSION_COOKIE}=${token}` }, e, at);
  assert.equal(res.status, 401, name);
  assert.equal(passes(res), false, name);
}

// Sair: apaga o cookie.
r = await get('/__logout', { cookie });
assert.equal(r.status, 303);
assert.ok((r.headers.get('set-cookie') ?? '').includes('Max-Age=0'));

// Texto do usuário é escapado na página de login.
assert.doesNotMatch(await (await get('/"><script>alert(1)</script>', html)).text(), /<script>alert/);

console.log(JSON.stringify({ verifyAuth: 'passed' }));
