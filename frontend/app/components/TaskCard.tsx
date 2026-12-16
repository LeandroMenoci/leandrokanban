"use client";

import { Task, TaskStatus } from "../types/task";

interface TaskCardProps {
    task: Task;
    isBusy: boolean;
    onMoveStatus: (taskId: number, nextStatus: TaskStatus) => Promise<void>;
    onDelete: (taskId: number) => Promise<void>;
}

const STATUS_LABELS: Record<TaskStatus, string> = {
    TODO: "A fazer",
    IN_PROGRESS: "Em andamento",
    DONE: "Concluído",
};

export function TaskCard({task, isBusy, onMoveStatus, onDelete}: TaskCardProps) {
    return (
        <article className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-sm">
            <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900">{task.title}</h3>
                <span className="shrink-0 rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                    {task.priority}
                </span>
            </div>

            {task.description && (
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{task.description}</p>
            )}

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                <div className="flex flex-wrap gap-1.5">
                    {(["TODO", "IN_PROGRESS", "DONE"] as TaskStatus[])
                    .filter((targetStatus) => targetStatus !== task.status)
                    .map((targetStatus) => (
                        <button
                            key={targetStatus}
                            type="button"
                            disabled={isBusy}
                            onClick={() => onMoveStatus(task.id, targetStatus)}
                            className="rounded border border-slate-300 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                            >
                                Mover para {STATUS_LABELS[targetStatus]}
                            </button>
                    ))}
                </div>

                <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => onDelete(task.id)}
                    className="rounded px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                    >
                        Excluir
                    </button>
            </div>
        </article>
    );
}