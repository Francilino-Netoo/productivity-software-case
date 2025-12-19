/**
 * * DECISÃO:
 * "use client" é necessário aqui pois temos manipulação de estado (useState)
 * e efeitos colaterais (useEffect) para preencher o formulário.
 */
"use client";

import { useEffect, useState } from "react";
import { trpc } from "@/trpc/client";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function EditTaskPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");

  // DECISÃO:
  // Estou reutilizando a busca da lista completa e filtrando o item aqui no front.
  // Em um app real com muitos dados, o ideal seria criar uma rota específica no backend (ex: getById),
  // mas para o teste isso economiza tempo e código.
  const { data: task, isLoading } = trpc.getTasks.useQuery(undefined, {
    select: (tasks) => tasks.find((t) => t.id === id),
  });

  // Preenche os campos do formulário assim que os dados da tarefa chegam do backend
  useEffect(() => {
    if (task) {
        setTitulo(task.titulo);
        setDescricao(task.descricao || "");
    }
  }, [task]);

  const updateMutation = trpc.updateTask.useMutation({
    onSuccess: () => {
      router.push("/");
      // DECISÃO: 
      // O router.refresh() é importante aqui. Ele garante que, ao voltar para a listagem,
      // o usuário veja os dados atualizados, e não a versão antiga que estava na memória.
      router.refresh();
    },
    onError: (err) => {
        alert("Erro ao salvar: " + err.message);
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate({ id, titulo, descricao });
  };

  if (isLoading) return <p>Carregando...</p>;
  if (!task) return <p>Tarefa não encontrada.</p>;

  // DECISÃO: 
  // Mantive o HTML/CSS básico para focar na lógica (React/tRPC) e entregar o requisito
  // de funcionalidade de forma rápida e clara.
  return (
    <div className="container">
      <h1>Editar Tarefa</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Título</label>
          <input 
            type="text" 
            value={titulo} 
            onChange={(e) => setTitulo(e.target.value)} 
          />
        </div>

        <div className="form-group">
          <label>Descrição</label>
          <textarea 
            value={descricao} 
            onChange={(e) => setDescricao(e.target.value)} 
          />
        </div>

        <div style={{ marginTop: "20px" }}>
            <button type="submit" disabled={updateMutation.isPending}>
                {updateMutation.isPending ? "Atualizando..." : "Atualizar"}
            </button>
            <Link href="/" style={{ marginLeft: "10px" }}>Cancelar</Link>
        </div>
      </form>
    </div>
  );
}