"use client";

import {FormEvent, useState} from "react";
import { CreateTaskPayload, TaskPriority } from "../types/task";

interface TaskFormProps {
    onCreateTask: (payload: CreateTaskPayload) => Promise<void>;
}

export function TaskForm({onCreateTask}: TaskFormProps) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState<TaskPriority>("MEDIUM");
    const [submitting, setSubmitting] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLocalError(null);

        const trimmedTitle = title.trim();
        if(!trimmedTitle) {
            setLocalError("Informe um título para a tarefa.");
            return;
        }

        setSubmitting(true);
        try{ 
            await onCreateTask({
                title: trimmedTitle,
                description: description.trim() || undefined,
                priority,
            });

            setTitle("");
            setDescription("");
            setPriority("MEDIUM");
        } catch (err) {
            setLocalError(err instanceof Error ? err.message : "Erro ao criar tarefa.")
        } finally {
            setSubmitting(false);
        }
    }

    return(
        <form onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
        >
            <div className="grid gap-3 md:grid-cols-4">
                <input
                    type="text"
                    placeholder="Título da tarefa *"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    disabled={submitting}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 md:col-span-2"
                />

                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as TaskPriority)}
                    disabled={submitting}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                >
                    <option value="LOW">Prioridade: Baixa</option>
                    <option value="MEDIUM">Prioridade: Média</option>
                    <option value="HIGH">Prioridade: Alta</option>
                </select>

                <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
                >
                    {submitting ? "Salvando..." : "Adicionar tarefa"}
                </button>
            </div>

            <textarea
                rows={2}
                placeholder="Descrição opcional..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={submitting}
                className="mt-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
            {localError && <p className="mt-2 text-xs font-medium text-red-600">{localError}</p>}
        </form>
    );
}