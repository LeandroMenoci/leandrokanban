import { getTasks } from "./services/taskServices";
import { Task } from "./types/task";

// Server Component: carrega as tarefas iniciais no servidor antes de renderizar o board
export default async function HomePage() {

  let initialTasks: Task[] = [];

  try{
    initialTasks = await getTasks();
  } catch {
    // Se a API estiver desligada no momento da carga inicial, o board ainda abre e exibe erro ao agir
    initialTasks = [];
  }

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-8">
      <header className="mb-6">
        <h1 className="txt-2xl font-bold text-slate-900">Kanban Pessoal</h1>
        <p className="text-sm text-slate-600">
          Next.js (App Router) + Spring Boot REST API
        </p>
      </header>
    </main>
  );
}