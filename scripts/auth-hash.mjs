// Gera a linha de um usuário para a variável AUTH_USERS (ver docs/ACESSO.md).
// Uso:  npm run auth:hash -- maria.silva
// A senha é digitada sem aparecer na tela e nunca é gravada em arquivo; só o hash é impresso.
import { pbkdf2Sync, randomBytes } from 'node:crypto';
import { createInterface } from 'node:readline';
import { pathToFileURL } from 'node:url';

export const ITERATIONS = 100000;
export const MIN_PASSWORD_LENGTH = 10;

export function makeHash(password, salt = randomBytes(16), iterations = ITERATIONS) {
  const hash = pbkdf2Sync(password, salt, iterations, 32, 'sha256');
  return `pbkdf2-sha256$${iterations}$${salt.toString('base64')}$${hash.toString('base64')}`;
}

function askHidden(question) {
  return new Promise((resolve) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    let muted = false;
    rl._writeToOutput = (text) => {
      if (!muted || text.includes('\n')) process.stdout.write(muted ? '\n' : text);
    };
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer);
    });
    muted = true;
  });
}

async function main() {
  const usuario = (process.argv[2] ?? '').trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,40}$/.test(usuario)) {
    console.error('Informe o usuário (3 a 40 caracteres: letras, números, ponto, hífen ou sublinhado).');
    console.error('Exemplo: npm run auth:hash -- maria.silva');
    process.exit(1);
  }
  if (!process.stdin.isTTY) {
    console.error('Rode este comando num terminal interativo (a senha é digitada sem aparecer).');
    process.exit(1);
  }
  const senha = await askHidden(`Senha para ${usuario}: `);
  if (senha.length < MIN_PASSWORD_LENGTH) {
    console.error(`A senha precisa ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`);
    process.exit(1);
  }
  const confirmacao = await askHidden('Repita a senha: ');
  if (senha !== confirmacao) {
    console.error('As senhas não conferem.');
    process.exit(1);
  }
  console.log('\nCopie a linha abaixo para dentro da lista AUTH_USERS na Vercel:\n');
  console.log(JSON.stringify({ usuario, hash: makeHash(senha) }));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
