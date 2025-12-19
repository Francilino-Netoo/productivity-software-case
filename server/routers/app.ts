import { z } from 'zod';
import { router, publicProcedure } from '../trpc';
// Importo o array de tarefas que está na memória
import { tasks, Task } from '../db';
import { TRPCError } from '@trpc/server';

export const appRouter = router({
  // 1. LISTAR TAREFAS
  getTasks: publicProcedure.query(() => {
    // Lógica simples de Array:
    // Uso o sort para inverter a ordem. Assim a tarefa criada agora aparece no topo da lista.
    return tasks.sort((a, b) => b.dataCriacao - a.dataCriacao);
  }),

  // 2. CRIAR TAREFA
  createTask: publicProcedure
    .input(z.object({
      // O Zod confere se o título foi preenchido. Se vier vazio, ele nem deixa continuar.
      titulo: z.string().min(1, "O título é obrigatório"),
      descricao: z.string().optional(),
    }))
    .mutation(({ input }) => {
      const newTask: Task = {
        // DECISÃO:
        // Criei um ID aleatório simples usando Math.random.
        // Como é um projeto de teste sem banco de dados real, isso funciona bem.
        id: Math.random().toString(36).substring(2, 15),
        titulo: input.titulo,
        descricao: input.descricao,
        dataCriacao: Date.now(),
      };
      
      // Adiciono a nova tarefa no final do array
      tasks.push(newTask);
      return newTask;
    }),

  // 3. ATUALIZAR TAREFA
  updateTask: publicProcedure
    .input(z.object({
      id: z.string(),
      titulo: z.string().min(1, "O título é obrigatório").optional(),
      descricao: z.string().optional(),
    }))
    .mutation(({ input }) => {
      // Procuro a posição da tarefa no array pelo ID
      const taskIndex = tasks.findIndex((t) => t.id === input.id);
      
      // Se não achar (index -1), aviso que deu erro.
      if (taskIndex === -1) {
          throw new TRPCError({
              code: 'NOT_FOUND',
              message: 'Tarefa não encontrada',
          });
      }
      
      const task = tasks[taskIndex];
      
      // Atualizo o item do array mesclando os dados antigos com os novos
      tasks[taskIndex] = {
          ...task,
          // Se o usuário mandou um título novo, eu uso. Se não, mantenho o antigo.
          titulo: input.titulo ?? task.titulo,
          descricao: input.descricao ?? task.descricao,
      };
      return tasks[taskIndex];
    }),

  // 4. DELETAR TAREFA
  deleteTask: publicProcedure
    .input(z.object({ id: z.string() })) 
    .mutation(({ input }) => {
      const index = tasks.findIndex((t) => t.id === input.id);
      
      if (index === -1) {
          throw new TRPCError({
              code: 'NOT_FOUND',
              message: 'Tarefa não encontrada',
          });
      }
      
      // O splice remove o item do array. É o jeito padrão do Javascript de deletar itens.
      tasks.splice(index, 1);
      return { success: true };
    }),
});

export type AppRouter = typeof appRouter;