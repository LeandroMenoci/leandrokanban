package com.kanban.portifolio_kanban.exception;

public class TaskNotFoundException extends RuntimeException{
    public TaskNotFoundException(Long id) {
        super("Tarefa não encotrada com o ID: " + id);
    }
}
