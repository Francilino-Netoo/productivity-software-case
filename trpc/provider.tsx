/**
 * Configuração do Provider
 * DECISÃO:
 * Esse arquivo funciona como um "envelope" para a aplicação toda.
 * Ele precisa ser "use client" porque usa Context API e State do React para guardar o cache dos dados.
 */
"use client";

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { httpBatchLink } from '@trpc/client';
import React, { useState } from 'react';
import { trpc } from './client';

export function TRPCProvider({ children }: { children: React.ReactNode }) {
  // Uso o useState aqui para garantir que o 'queryClient' seja criado apenas UMA vez
  // quando a aplicação carrega no navegador. Se eu não usasse useState, 
  // o cache seria resetado toda vez que esse componente renderizasse.
  const [queryClient] = useState(() => new QueryClient());

  const [trpcClient] = useState(() =>
    trpc.createClient({
      links: [
        // performance
        // O httpBatchLink é muito útil: se a página fizer 3 buscas ao mesmo tempo,
        // ele agrupa tudo em uma única requisição HTTP para o servidor, economizando rede.
        httpBatchLink({
          url: '/api/trpc',
        }),
      ],
    })
  );

  return (
    // Envolvemos a aplicação com os Providers do tRPC e do React Query.
    // Isso é o que permite usar os hooks "trpc.useQuery" lá nas páginas.
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </trpc.Provider>
  );
}