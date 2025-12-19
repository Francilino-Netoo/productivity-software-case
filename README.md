# Task Management System (Fullstack Challenge)

This project was developed as part of the technical test for the Fullstack developer position. The solution focuses on implementing a robust, Type-Safe, and performant architecture using the latest Next.js ecosystem.

## Architecture and Technical Decisions

### 1. Tech Stack
- **Framework**: Next.js 15 (App Router) - Chosen for its native Server-Side Rendering (SSR) capabilities and build optimizations.
- **Client-Server Communication**: **tRPC** (v11/next) - Implemented to ensure end-to-end Type Safety between backend and frontend, eliminating the need to manually generate types or use Swagger/OpenAPI for an internal scope.
- **State Management**: **TanStack Query** (via tRPC wrapper) - Used for caching, automatic revalidation, and optimistic UI feedback.
- **Validation**: **Zod** - Ensures input data on the backend is strictly typed and validated before processing.

### 2. Backend (Server-Side)
- **Persistence**: As requested in the requirements, an **In-Memory Store** (volatile array) was implemented. The structure was isolated in `server/db.ts` to simulate a data repository.
  - *Note*: In a production environment, this layer could be easily replaced by an ORM (Prisma/Drizzle) connecting to a Postgres or Redis database, keeping the tRPC interface intact.
- **Routes and Procedures**:
  - `getTasks`: Uses `publicProcedure.query` for data fetching.
  - `createTask`, `updateTask`, `deleteTask`: Use `publicProcedure.mutation` for write operations.

### 3. Frontend (Client-Side)
- **SSR & Hydration**: The initial task list is pre-rendered on the server (SSR) for SEO and First Contentful Paint (FCP) performance, and hydrated on the client by tRPC.
- **UX/UI**:
  - The interface was intentionally kept minimalist ("Less is more"), using pure CSS and semantic HTML to ensure accessibility and lightweight performance.
  - The focus was on **usability**: immediate visual feedback on destructive interactions and real-time form validation.

## Running Instructions

### Prerequisites
- Node.js 18+
- NPM

### Steps
1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`.

3. To create a production build:
   ```bash
   npm run build
   npm start
   ```

## Folder Structure
- `/app`: Next.js Pages and Layouts (App Router).
- `/server`: Backend logic (tRPC Routers definition and "Database").
- `/trpc`: tRPC client configuration and Providers (React Query).
