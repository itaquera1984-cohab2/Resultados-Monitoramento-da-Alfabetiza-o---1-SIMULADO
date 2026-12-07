// Vercel Routing Middleware: exige login antes de qualquer página, arquivo ou /api.
// Lógica, variáveis de ambiente e formato dos usuários: ver auth/access.ts e docs/ACESSO.md.
import { handleRequest } from './auth/access.js'; // extensão exigida pelo Node (runtime do middleware na Vercel)

export default function middleware(request: Request): Promise<Response> {
  return handleRequest(request, process.env);
}
