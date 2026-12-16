"use cliente"

import React, { use, useState } from "react";
import { CreateTaskPayload, Task, TaskStatus } from "../types/task"
import { createTask, deleteTask, getTasks, updateTask } from "../services/taskServices";
import { TaskForm } from "./TaskForm";
import { TaskCard } from "./TaskCard";


interface KanbanBoardProps {
    initialTasks: Task[]; // Recebido do Server Component na carga inicial
}

// Configuração das 3 colunas fixas do quadro Kanban
const COLUMNS: {status: TaskStatus; title: string}[] = [
    {status: "TODO", title: "A fazer"},
    {status: "IN_PROGRESS", title: "Em andamento"},
    {status: "DONE", title: "Concluído"}
];

// Gerencia o estado das tarefas no cliente e sincroniza mutações com o Spring Boot
export function KanbanBoard({initialTasks}: KanbanBoardProps){
    const [tasks, setTasks] = useState<Task[]>(initialTasks);
    const [search, setSearch] = useState("");
    const [busyTaskId, setBusyTaskId] = useState<number | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    // Recarrega a lista a partir do backend mantendo o termo de busca atual
    async function refreshTasks(currentSearch = search) {
        const updateList = await getTasks({search: currentSearch});
        setTasks(updateList);
    }

    // Envia POST /api/tasks e atualiza a lista local
    async function handleCreateTask(payload: CreateTaskPayload) {
        setErrorMessage(null);
        const created = await createTask(payload);
        setTasks((prev) => [created, ...prev]);
    }

    // Envia PATCH /api/tasks/{id} com o novo status e atualiza o item na lista
    async function handleMoveStatus(taskId: number, nextStatus: TaskStatus) {
        setErrorMessage(null);
        setBusyTaskId(taskId);
        try{
            const updated = await updateTask(taskId, { status: nextStatus});
            setTasks((prev) => prev.map((item) => (item.id === taskId ? updated : item)));
        } catch(err) {
            setErrorMessage(err instanceof Error ? err.message : "Erro ao atualizar status.");
        } finally {
            setBusyTaskId(null);
        }
    }

    // Envia DELETE /api/tasks/{id} e remove o card do estado local
    async function handleDeleteTask(taskId: number){
        setErrorMessage(null);
        setBusyTaskId(taskId);
        try{
            await deleteTask(taskId);
            setTasks((prev) => prev.filter((item) => item.id !== taskId));
        } catch (err) {
            setErrorMessage(err instanceof Error ? err.message : "Erro ao excluir tarefa.");
        } finally {
            setBusyTaskId(null)
        }
    }

    // Consulta o endpoint GET /api/tasks?search=... ao enviar a busca
    async function handleSearchSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setErrorMessage(null);
        try {
            await refreshTasks(search);
        } catch (err) {
            setErrorMessage(err instanceof Error ? err.message : "Erro ao buscar tarefas.");
        }
    }

    // Limpa o filtro de busca e traz todas as tarefas novamente
    async function handleClearSearch() {
        setSearch("");
        setErrorMessage(null);
        try {
            await refreshTasks("");
        } catch (err) {
            setErrorMessage(err instanceof Error ? err.message : "Erro ao recarregar tarefas.");
        }
    }

    return (
        <section className="space-y-6">
            <TaskForm onCreateTask={handleCreateTask}/>
            
            {/* Barra de busca integrada ao filtro do backend */}
            <form onSubmit={handleSearchSubmit} className="flex flex-wrap gap-2">
                <input
                    type="text"
                    placeholder="Bucar por título..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full max-w-sm rounded-lg border - border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                />
                <button
                    type="submit"
                    className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
                >
                    Buscar
                </button>
                {search && (
                    <button
                        type="button"
                        onClick={handleClearSearch}
                        className="rounded-lg border border-slate-300 bg-white - px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                        Limpar
                    </button>
                )}
            </form>

            {errorMessage && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
                    {errorMessage}
                </div>
            )}
            
            {/* Grade de 3 colunas do Kanban */}
            <div className="grid gap-4 md:grid-cols-3">
                {COLUMNS.map((col) => {
                    const columnTasks = tasks.filter((t) => t.status === col.status);
                    return (
                        <div
                            key={col.status}
                            className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                        >
                            <div className="mb-3 flex items-center justify-between">
                                <h2 className="text-sm font-bold text-slate-800">{col.title}</h2>
                                <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                                    {columnTasks.length}
                                </span>
                            </div>

                            <div className="space-y-3">
                                {columnTasks.length === 0 ? (
                                    <p className="pu-6 text-center text-xs text-slate-400">
                                        Nenhuma tarefa nesta colunas.
                                    </p>
                                ) : (
                                    columnTasks.map((task) => (
                                        <TaskCard
                                            key={task.id}
                                            task={task}
                                            isBusy={busyTaskId === task.id}
                                            onMoveStatus={handleMoveStatus}
                                            onDelete={handleDeleteTask}
                                        />
                                    ))
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}