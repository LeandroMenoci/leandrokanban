import { getTasks } from "../services/taskServices";
import { Task } from "../types/task";
import { KanbanBoard } from "./KanbanBoard";


// Componente assíncrono que busca as tarefas no servidor dentro de um <Suspense>
export async function TasksLoader() {
    let initialTasks: Task[] = [];

    try {
        // Executa o fetch(..., { cache: "no-store" }) dentro da árvore protegida por Suspense
        initialTasks = await getTasks();
    } catch {
        // Se a API estiver fora do ar na carga inicial, inicia vazio e exibe erro nas ações
        initialTasks = [];
    }

    return <KanbanBoard initialTasks={initialTasks}/>;
}