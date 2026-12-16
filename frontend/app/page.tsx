import { Suspense } from "react";
import { getTasks } from "./services/taskServices";
import { Task } from "./types/task";
import { TasksLoader } from "./components/TasksLoader";


// Fallback determinístico exibido enquanto os dados dinâmicos resolvem
function KanbanFallback() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
      Carregando quadro Kanban...
    </div>
  )
}

// Server Component: carrega as tarefas iniciais no servidor antes de renderizar o board
export default async function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-8">
      <header className="mb-6">
        <h1 className="txt-2xl font-bold text-slate-900">Kanban Pessoal</h1>
        <p className="text-sm text-slate-600">
          Next.js (App Router) + Spring Boot REST API
        </p>
      </header>

      <Suspense fallback={<KanbanFallback/>}>
        <TasksLoader/>
      </Suspense>
    </main>
  );
}