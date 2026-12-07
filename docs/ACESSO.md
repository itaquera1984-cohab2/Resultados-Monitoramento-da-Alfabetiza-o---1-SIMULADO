# Acesso com usuário e senha

O site só abre depois do login. O bloqueio é feito por `middleware.ts` (Vercel Routing Middleware), que roda antes de qualquer resposta: páginas, arquivos JavaScript com os dados dos estudantes e `/api`. Quem não fez login recebe a tela de login (ou `401 Não autenticado.` para arquivos e API).

O mesmo mecanismo e a mesma lista de usuários servem para os dois painéis:

- BI Fluência Leitora (`bi-fluencia-pinda-2026`)
- Avaliação Oral de Matemática (`avaliacao-oral-de-matematica-2026`)

## Variáveis de ambiente (somente no painel da Vercel)

Cadastre em **Project → Settings → Environment Variables**, nos ambientes *Production* e *Preview*. Nunca grave esses valores no repositório.

| Nome | Formato | Observação |
|---|---|---|
| `AUTH_USERS` | Lista JSON: `[{"usuario":"maria.silva","hash":"pbkdf2-sha256$100000$<sal>$<hash>"}, ...]` | Cada item é gerado pelo comando abaixo. Pode ser a mesma lista nos dois projetos. |
| `AUTH_SECRET` | Texto aleatório com pelo menos 32 caracteres | Assina o cookie de sessão. Use um valor diferente em cada projeto. |

Sem essas variáveis, ou com valor inválido, o site mostra "Acesso indisponível" e não entrega nenhum dado (falha fechada).

## Cadastrar um usuário

No computador, dentro da pasta do projeto:

```
npm run auth:hash -- maria.silva
```

O comando pede a senha duas vezes, sem mostrá-la na tela (mínimo de 10 caracteres), e imprime uma linha como:

```
{"usuario":"maria.silva","hash":"pbkdf2-sha256$100000$...$..."}
```

Cole essa linha dentro dos colchetes de `AUTH_USERS`, separando os usuários por vírgula. A senha em si não é gravada em lugar nenhum; só o hash vai para a Vercel.

Para gerar um `AUTH_SECRET`:

```
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

Depois de alterar variáveis, faça um novo deploy (Deployments → Redeploy) para que passem a valer.

## Operações comuns

- **Remover o acesso de alguém**: apague o item da pessoa em `AUTH_USERS` e faça redeploy. A sessão dela deixa de valer na próxima requisição.
- **Trocar a senha de alguém**: gere uma nova linha com `npm run auth:hash` e substitua a antiga.
- **Desconectar todo mundo**: troque o `AUTH_SECRET`.
- **Sair**: o botão "Sair" do painel (endereço `/__logout`) apaga o cookie da sessão.

## Detalhes técnicos

- Senhas: PBKDF2-SHA256, 100.000 iterações, sal aleatório de 16 bytes por usuário. Usuário é comparado sem diferenciar maiúsculas.
- Sessão: cookie `__Host-pinda_sessao` (HttpOnly, Secure, SameSite=Lax), assinado com HMAC-SHA256, válido por 12 horas.
- O login só aceita envio vindo do próprio site; depois do login a pessoa volta para a página que tinha pedido (somente caminhos do próprio site).
- Não há limite de tentativas por IP (o middleware não guarda estado); cada tentativa errada espera 400 ms. Use senhas longas.
- Testes: `npm run verify:auth`.
