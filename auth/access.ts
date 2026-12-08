// Controle de acesso por usuário e senha — lógica usada por /middleware.ts (Vercel Routing Middleware, Edge).
//
// Roda antes de QUALQUER resposta do site (página, arquivos JS com os dados e /api),
// então nada é entregue a quem não fez login.
//
// Configuração — somente no painel da Vercel (Settings → Environment Variables),
// nunca no repositório:
//   AUTH_USERS   lista JSON de usuários. Cada item é gerado por `npm run auth:hash -- <usuario>`:
//                [{"usuario":"maria.silva","hash":"pbkdf2-sha256$100000$<sal>$<hash>"}, ...]
//   AUTH_SECRET  texto aleatório com pelo menos 32 caracteres; assina o cookie de sessão.
//                Trocar o valor desconecta todos os usuários.
// Sem essas variáveis (ou com valor inválido) o site fica bloqueado — falha fechada.
//
// Rotas próprias: /__login (formulário e envio) e /__logout (encerra a sessão).

const LOGIN_PATH = '/__login';
const LOGOUT_PATH = '/__logout';
export const SESSION_COOKIE = '__Host-pinda_sessao';
export const SESSION_TTL_SECONDS = 12 * 60 * 60;
const MIN_SECRET_LENGTH = 32;
const HASH_PREFIX = 'pbkdf2-sha256';

const encoder = new TextEncoder();

interface UserEntry {
  usuario: string;
  hash: string;
}

interface AuthConfig {
  users: Map<string, string>;
  secret: string;
}

// ---------- utilidades ----------

const normalizeUser = (value: string) => value.trim().toLowerCase();

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlDecode(value: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]*$/.test(value)) return null;
  try {
    const padded = value.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (value.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  } catch {
    return null;
  }
}

function base64Decode(value: string): Uint8Array | null {
  try {
    const binary = atob(value);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  } catch {
    return null;
  }
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  return diff === 0;
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

// ---------- configuração ----------

export function readConfig(env: Record<string, string | undefined>): AuthConfig | null {
  const secret = env.AUTH_SECRET ?? '';
  if (secret.length < MIN_SECRET_LENGTH) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(env.AUTH_USERS ?? '');
  } catch {
    return null;
  }
  if (!Array.isArray(parsed) || parsed.length === 0) return null;
  const users = new Map<string, string>();
  for (const item of parsed as UserEntry[]) {
    if (!item || typeof item.usuario !== 'string' || typeof item.hash !== 'string') return null;
    const usuario = normalizeUser(item.usuario);
    if (!usuario || !item.hash.startsWith(`${HASH_PREFIX}$`)) return null;
    users.set(usuario, item.hash);
  }
  return { users, secret };
}

// ---------- senha (PBKDF2-SHA256) ----------

async function pbkdf2(password: string, salt: Uint8Array, iterations: number, length: number): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, key, length * 8);
  return new Uint8Array(bits);
}

// Hash fictício usado quando o usuário não existe, para que a resposta leve o mesmo tempo.
const DUMMY_HASH = `${HASH_PREFIX}$100000$AAAAAAAAAAAAAAAAAAAAAA==$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=`;

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [prefix, iterText, saltText, hashText] = stored.split('$');
  const iterations = Number(iterText);
  const salt = base64Decode(saltText ?? '');
  const expected = base64Decode(hashText ?? '');
  if (prefix !== HASH_PREFIX || !Number.isInteger(iterations) || iterations < 1 || iterations > 1_000_000 || !salt || !expected || expected.length === 0) {
    return false;
  }
  const actual = await pbkdf2(password, salt, iterations, expected.length);
  return constantTimeEqual(actual, expected);
}

// ---------- sessão (cookie assinado com HMAC-SHA256) ----------

const hmacKeys = new Map<string, Promise<CryptoKey>>();
function hmacKey(secret: string): Promise<CryptoKey> {
  let key = hmacKeys.get(secret);
  if (!key) {
    key = crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
    hmacKeys.set(secret, key);
  }
  return key;
}

export async function createSessionToken(usuario: string, secret: string, nowMs = Date.now()): Promise<string> {
  const payload = base64UrlEncode(encoder.encode(JSON.stringify({ u: usuario, exp: Math.floor(nowMs / 1000) + SESSION_TTL_SECONDS })));
  const signature = new Uint8Array(await crypto.subtle.sign('HMAC', await hmacKey(secret), encoder.encode(payload)));
  return `${payload}.${base64UrlEncode(signature)}`;
}

export async function readSessionToken(token: string, config: AuthConfig, nowMs = Date.now()): Promise<string | null> {
  const [payload, signatureText, extra] = token.split('.');
  if (!payload || !signatureText || extra !== undefined) return null;
  const signature = base64UrlDecode(signatureText);
  if (!signature) return null;
  const valid = await crypto.subtle.verify('HMAC', await hmacKey(config.secret), signature, encoder.encode(payload));
  if (!valid) return null;
  try {
    const data = JSON.parse(new TextDecoder().decode(base64UrlDecode(payload) ?? new Uint8Array()));
    if (typeof data.u !== 'string' || typeof data.exp !== 'number') return null;
    if (data.exp <= Math.floor(nowMs / 1000)) return null;
    // Usuário removido de AUTH_USERS perde o acesso na hora.
    return config.users.has(data.u) ? data.u : null;
  } catch {
    return null;
  }
}

function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get('cookie');
  if (!header) return null;
  for (const part of header.split(';')) {
    const index = part.indexOf('=');
    if (index > -1 && part.slice(0, index).trim() === name) return part.slice(index + 1).trim();
  }
  return null;
}

// ---------- respostas ----------

const PAGE_HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  // "same-origin" (e não "no-referrer"): com no-referrer o navegador envia `Origin: null` no POST do
  // formulário de login, e a checagem de origem recusaria o próprio site.
  'Referrer-Policy': 'same-origin',
};

// Sinal da Vercel para seguir com a requisição (equivale a `next()` de @vercel/functions).
const continueRequest = () => new Response(null, { headers: { 'x-middleware-next': '1' } });

function safeNextPath(value: string | null): string {
  if (!value || !value.startsWith('/') || value.startsWith('//') || value.startsWith('/\\') || value.startsWith(LOGIN_PATH) || value.startsWith(LOGOUT_PATH)) {
    return '/';
  }
  return value;
}

function loginPage(status: number, nextPath: string, message = ''): Response {
  const alert = message
    ? `<p class="erro" id="erro" role="alert">${escapeHtml(message)}</p>`
    : '<p class="erro" id="erro" role="alert" hidden></p>';
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Acesso restrito — Secretaria Municipal de Educação de Pindamonhangaba</title>
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px;
         font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; background: #f1f5f9; color: #0f172a; }
  main { width: 100%; max-width: 400px; background: #fff; border-radius: 16px; padding: 32px;
         box-shadow: 0 1px 3px rgba(15, 23, 42, .12); border-top: 6px solid #1d4ed8; }
  h1 { font-size: 1.25rem; margin: 0 0 4px; }
  .sub { margin: 0 0 24px; color: #475569; font-size: .9rem; }
  label { display: block; font-weight: 600; font-size: .9rem; margin: 16px 0 6px; }
  input { width: 100%; padding: 12px; font-size: 1rem; border: 1px solid #94a3b8; border-radius: 10px; }
  input:focus { outline: 3px solid #93c5fd; border-color: #1d4ed8; }
  button { width: 100%; margin-top: 24px; padding: 12px; font-size: 1rem; font-weight: 700; color: #fff;
           background: #1d4ed8; border: 0; border-radius: 10px; cursor: pointer; }
  button:hover { background: #1e40af; }
  button:focus-visible { outline: 3px solid #93c5fd; outline-offset: 2px; }
  .erro { margin: 16px 0 0; padding: 10px 12px; border-radius: 10px; background: #fef2f2; color: #991b1b; font-size: .9rem; }
  .nota { margin: 20px 0 0; color: #64748b; font-size: .8rem; }
</style>
</head>
<body>
<main>
  <h1>Acesso restrito</h1>
  <p class="sub">Secretaria Municipal de Educação de Pindamonhangaba. Entre com o usuário e a senha que você recebeu.</p>
  <form method="post" action="${LOGIN_PATH}" aria-describedby="erro">
    <input type="hidden" name="next" value="${escapeHtml(nextPath)}">
    <label for="usuario">Usuário</label>
    <input id="usuario" name="usuario" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" required autofocus>
    <label for="senha">Senha</label>
    <input id="senha" name="senha" type="password" autocomplete="current-password" required>
    ${alert}
    <button type="submit">Entrar</button>
  </form>
  <p class="nota">Os dados deste painel são de estudantes e de uso exclusivo da rede municipal.</p>
</main>
</body>
</html>`;
  return new Response(html, { status, headers: PAGE_HEADERS });
}

function notConfiguredPage(): Response {
  const html = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow">
<title>Acesso indisponível</title></head><body style="font-family:system-ui,sans-serif;padding:40px">
<h1>Acesso indisponível</h1><p>O controle de acesso deste site ainda não foi configurado. Avise a equipe responsável.</p></body></html>`;
  return new Response(html, { status: 503, headers: PAGE_HEADERS });
}

function wantsHtml(request: Request): boolean {
  return (request.method === 'GET' || request.method === 'HEAD') && (request.headers.get('accept') ?? '').includes('text/html');
}

function sessionCookie(value: string, maxAge: number): string {
  return `${SESSION_COOKIE}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// ---------- middleware ----------

export async function handleRequest(request: Request, env: Record<string, string | undefined>, nowMs = Date.now()): Promise<Response> {
  const url = new URL(request.url);
  const config = readConfig(env);
  if (!config) {
    return wantsHtml(request) ? notConfiguredPage() : new Response('Acesso não configurado.', { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }

  if (url.pathname === LOGOUT_PATH) {
    return new Response(null, { status: 303, headers: { Location: '/', 'Set-Cookie': sessionCookie('', 0), 'Cache-Control': 'no-store' } });
  }

  if (url.pathname === LOGIN_PATH) {
    if (request.method !== 'POST') return loginPage(200, safeNextPath(url.searchParams.get('next')));
    const origin = request.headers.get('origin');
    const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
    const allowedOrigins = new Set([url.origin, ...(host ? [`https://${host}`] : [])]);
    if (origin && !allowedOrigins.has(origin)) return new Response('Origem não permitida.', { status: 403 });
    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      return loginPage(400, '/', 'Não foi possível ler o formulário. Tente novamente.');
    }
    const usuario = normalizeUser(String(form.get('usuario') ?? ''));
    const senha = String(form.get('senha') ?? '');
    const nextPath = safeNextPath(String(form.get('next') ?? '/'));
    const stored = config.users.get(usuario);
    const ok = (await verifyPassword(senha, stored ?? DUMMY_HASH)) && stored !== undefined && senha.length > 0;
    if (!ok) {
      await wait(400);
      return loginPage(401, nextPath, 'Usuário ou senha incorretos.');
    }
    const token = await createSessionToken(usuario, config.secret, nowMs);
    return new Response(null, {
      status: 303,
      headers: { Location: nextPath, 'Set-Cookie': sessionCookie(token, SESSION_TTL_SECONDS), 'Cache-Control': 'no-store' },
    });
  }

  const token = readCookie(request, SESSION_COOKIE);
  if (token && (await readSessionToken(token, config, nowMs))) return continueRequest();

  if (wantsHtml(request)) return loginPage(401, safeNextPath(url.pathname + url.search));
  return new Response('Não autenticado.', { status: 401, headers: { 'Cache-Control': 'no-store' } });
}
