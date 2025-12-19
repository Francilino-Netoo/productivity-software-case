/**
 * O "use client" marca este arquivo como um Client Component.
 * Isso é obrigatório aqui porque usamos hooks do React (useState) e interatividade no formulário.
 */
"use client";

import { useState } from "react";
// DECISÃO: 
// Importando o tRPC client. A grande vantagem aqui é que ele já sabe
// que 'createTask' espera um { titulo, descricao }. O TypeScript me ajuda a não errar o nome dos campos.
import { trpc } from "@/trpc/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewTaskPage() {
  const router = useRouter();
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [error, setError] = useState("");

  // DECISÃO: 
  // O hook useMutation do tRPC abstrai toda a lógica de fetch. 
  // Não preciso criar estados manuais de "isLoading" ou "isError", ele já me entrega o "isPending".
  const createMutation = trpc.createTask.useMutation({
    onSuccess: () => {
      // Redireciona para home após criar
      router.push("/");
      // DECISÃO IMPORTANTE:
      // O router.refresh() força o Next.js a revalidar os dados da página atual (ou da que vamos navegar).
      // Sem isso, a lista de tarefas na Home poderia mostrar dados antigos cacheados.
      router.refresh(); 
    },
    onError: (err) => {
        // Exibe o erro que veio do backend (provavelmente validação do Zod)
        setError(err.message); 
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // DECISÃO: Validação no Front (UX)
    // Faço uma checagem rápida aqui para dar feedback instantâneo ao usuário.
    // Isso economiza uma ida ao servidor se o campo estiver vazio.
    if (!titulo) {
        alert("O título é obrigatório");
        return;
    }
    createMutation.mutate({ titulo, descricao });
  };

  return (
    <div className="container">
      <h1>Nova Tarefa</h1>
      
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Título *</label>
          <input 
            type="text" 
            value={titulo} 
            onChange={(e) => setTitulo(e.target.value)} 
            placeholder="Ex: Francilino Neto está aprovado no processo seletivo..."
          />
        </div>

        <div className="form-group">
          <label>Descrição</label>
          <textarea 
            value={descricao} 
            onChange={(e) => setDescricao(e.target.value)} 
            rows={3}
          />
        </div>

        <div style={{ marginTop: "20px" }}>
            {/* DECISÃO: UX
               Desabilito o botão enquanto a mutação está pendente (isPending)
               para evitar cliques duplos ou envio repetido.
            */}
            <button type="submit" disabled={createMutation.isPending}>
                {createMutation.isPending ? "Salvando..." : "Salvar"}
            </button>
            <Link href="/" style={{ marginLeft: "10px" }}>Cancelar</Link>
        </div>
      </form>
    </div>
  );
}