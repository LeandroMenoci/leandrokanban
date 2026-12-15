import { CreateTaskPayload, Task, TaskStatus, UpdateTaskPayload } from "../types/task";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
const TASKS_ENDPOINT = `${API_BASE_URL}/api/tasks`;


async function parseRespone<T>(response: Response): Promise<T> {
    if(!response.ok) {
        let errorMessage = `Erro HTTP ${response.status}`;
        try {
            const errorBody = await response.json();
            if(errorBody?.message) {
                errorMessage = errorBody.message;
            }
        } catch{

        }
        throw new Error(errorMessage);
    }

    if(response.status === 204) {
        return undefined as T;
    }

    return response.json() as Promise<T>;
}

export async function getTasks(params?: {status?: TaskStatus; search?: string}): Promise<Task[]> {
    const url = new URL(TASKS_ENDPOINT);

    if(params?.status) {
        url.searchParams.set("status", params.status);
    }
    if(params?.search && params.search.trim().length > 0) {
        url.searchParams.set("search", params.search.trim());
    }

    const response = await fetch(url.toString(), { cache: "no-store"});
    return parseRespone<Task[]>(response);
}

export async function createTask(payload: CreateTaskPayload): Promise<Task> {
    const response = await fetch(TASKS_ENDPOINT, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    return parseRespone<Task>(response);
}

export async function updateTask(id: number, payload: UpdateTaskPayload): Promise<Task>{
    const response = await fetch(`${TASKS_ENDPOINT}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    return parseRespone<Task>(response);
}

export async function deleteTask(id: number): Promise<void> {
    const response = await fetch(`${TASKS_ENDPOINT}/${id}`, {
        method: "DELETE",
    });

    await parseRespone<void>(response);
}