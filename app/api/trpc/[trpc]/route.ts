import { fetchRequestHandler } from '@trpc/server/adapters/fetch';
import { appRouter } from '@/server/routers/app';

// Esse handler é o "adaptador" que faz o Next.js conversar com o tRPC.
// Qualquer chamada para /api/trpc/* vai cair aqui e ser roteada para o procedimento certo no appRouter.
const handler = (req: Request) =>
  fetchRequestHandler({
    endpoint: '/api/trpc',
    req,
    router: appRouter,
    // DECISÃO:
    // Deixei o contexto vazio ({}) de propósito.
    // Como o desafio não pede autenticação (login) e o banco é apenas um array em memória,
    // não precisei injetar nada aqui (como tokens ou conexão de DB) para manter simples.
    createContext: () => ({}),
  });

// Exportando GET e POST porque o tRPC usa os dois:
// GET para buscar dados (queries) e POST para mudar dados (mutations).
export { handler as GET, handler as POST };