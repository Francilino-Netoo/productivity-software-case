/**
 * Página Principal
 * DECISÃO:
 * O "use client" está aqui porque essa tela tem muita interação:
 * botões de clicar, alertas e estado de carregamento.
 */
"use client";

import { trpc } from "@/trpc/client";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  // DECISÃO:
  // Criei esse estado para guardar APENAS o ID da tarefa que está sendo excluída agora.
  // Assim, se o usuário clicar em excluir na tarefa 1, só o botão da tarefa 1 fica carregando ("..."),
  // e não a tela inteira. Fica mais fluido.
  const [idsToDelete, setIdsToDelete] = useState<Set<string>>(new Set());
  
  const utils = trpc.useUtils();
  const tasksQuery = trpc.getTasks.useQuery();
  
  const deleteMutation = trpc.deleteTask.useMutation({
    onSuccess: () => {
      // DECISÃO:
      // Assim que o backend confirma que deletou, eu mando recarregar a lista ("getTasks").
      // Isso é melhor que tentar remover o item do array na mão, pois garante que
      // o que está na tela é exatamente o que está no "banco de dados".
      utils.getTasks.invalidate();
    },
  });

  const handleDelete = async (id: string, titulo: string) => {
    // DECISÃO:
    // Usei o 'confirm' nativo do navegador.
    // (evitar clique acidental)
    // com zero linhas de código extra. Simples e funcional.
    if (!confirm(`Tem certeza que deseja excluir "${titulo}"?`)) return;
    
    // Adiciona esse ID na lista de "estou excluindo este aqui"
    setIdsToDelete((prev) => new Set(prev).add(id));

    try {
        await deleteMutation.mutateAsync({ id });
    } catch (e) {
        alert("Erro ao excluir tarefa");
        console.error(e);
    } finally {
        // DECISÃO:
        // O finally garante que o botão vai ser desbloqueado (sair do loading)
        // mesmo se der erro na exclusão. Isso evita que o botão trave para sempre.
        setIdsToDelete((prev) => {
            const next = new Set(prev);
            next.delete(id);
            return next;
        });
    }
  };

  if (tasksQuery.isLoading) return <p>Carregando...</p>;
  if (tasksQuery.isError) return <p className="error">Erro: {tasksQuery.error.message}</p>;

  const tasks = tasksQuery.data ?? [];

  return (
    <div className="container">
      <header>
        <h1>Lista de Tarefas</h1>
        <Link href="/new">
          <button>+ Nova Tarefa</button>
        </Link>
      </header>
      
      {tasks.length === 0 ? (
        <p>Nenhuma tarefa cadastrada.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <div>
                <strong>{task.titulo}</strong>
                {task.descricao && <p style={{ margin: "5px 0", color: "#555" }}>{task.descricao}</p>}
                <span className="task-meta">Criado em: {new Date(task.dataCriacao).toLocaleDateString("pt-BR")} às {new Date(task.dataCriacao).toLocaleTimeString("pt-BR")}</span>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <Link href={`/edit/${task.id}`}>
                    <button className="secondary">Editar</button>
                </Link>
                {/* Botão inteligente: 
                   Se o ID desta tarefa estiver na lista 'idsToDelete', mostro "..."
                */}
                <button 
                  className="danger"
                  onClick={() => handleDelete(task.id, task.titulo)}
                  disabled={idsToDelete.has(task.id)}
                >
                  {idsToDelete.has(task.id) ? "..." : "Excluir"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}