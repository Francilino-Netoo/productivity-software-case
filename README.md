# Sistema de Gerenciamento de Tarefas (Desafio Fullstack)

Este projeto foi desenvolvido como parte do teste técnico para a vaga de desenvolvedor Fullstack. A solução foca na implementação de uma arquitetura robusta, Type-Safe e performática utilizando o ecossistema Next.js mais recente.

## Arquitetura e Decisões Técnicas

### 1. Stack Tecnológica
- **Framework**: Next.js 15 (App Router) - Escolhido pela capacidade de SSR (Server-Side Rendering) nativo e otimizações de build.
- **Comunicação Client-Server**: **tRPC** (v11/next) - Implementado para garantir segurança de tiagem (Type Safety) ponta-a-ponta entre backend e frontend, eliminando a necessidade de gerar tipos manualmente ou usar Swagger/OpenAPI para um escopo interno.
- **Gerenciamento de Estado**: **TanStack Query** (via wrapper do tRPC) - Utilizado para cache, revalidação automática e feedback otimista na UI.
- **Validação**: **Zod** - Garante que os dados de entrada no backend estejam estritamente tipados e validados antes do processamento.

### 2. Backend (Server-Side)
- **Persistência**: Conforme solicitado nos requisitos, foi implementado um **In-Memory Store** (array volátil). A estrutura foi isolada em `server/db.ts` para simular um repositório de dados.
  - *Nota*: Em um ambiente de produção, esta camada seria facilmente substituída por um ORM (Prisma/Drizzle) conectando a um banco Postgres ou Redis, mantendo a interface do tRPC intacta.
- **Rotas e Procedimentos**:
  - `getTasks`: Utiliza `publicProcedure.query` para busca de dados.
  - `createTask`, `updateTask`, `deleteTask`: Utilizam `publicProcedure.mutation` para operações de escrita.

### 3. Frontend (Client-Side)
- **SSR & Hydration**: A listagem inicial de tarefas é pré-renderizada no servidor (SSR) para SEO e performance de First Contentful Paint (FCP), sendo hidratada no cliente pelo tRPC.
- **UX/UI**:
  - A interface foi mantida intencionalmente minimalista ("Menos é mais"), utilizando CSS puro e HTML semântico para garantir acessibilidade e leveza.
  - O foco foi na **usabilidade**: feedback visual imediato em interações destrutivas e validação de formulários em tempo real.

## Instruções de Execução

### Pré-requisitos
- Node.js 18+
- NPM

### Passos
1. Instale as dependências:
   ```bash
   npm install
   ```

2. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
   A aplicação estará disponível em `http://localhost:3000`.

3. Para gerar o build de produção:
   ```bash
   npm run build
   npm start
   ```

## Estrutura de Pastas
- `/app`: Páginas e Layouts do Next.js (App Router).
- `/server`: Lógica de backend (Definição de Routers tRPC e "Banco de Dados").
- `/trpc`: Configuração do cliente tRPC e Providers (React Query).
