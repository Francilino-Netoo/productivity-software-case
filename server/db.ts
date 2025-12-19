export interface Task {
  id: string;
  titulo: string;
  descricao?: string;
  dataCriacao: number;
}

// Optei por usar um array simples em memória para persistência
// Conforme solicitado no desafio ("não há necessidade de persistência em banco de dados")
// Em um cenário real de produção, isso seria substituído por um Prisma/Postgres, etc.
export const tasks: Task[] = [];
