package com.kanban.portifolio_kanban.controller;

import com.kanban.portifolio_kanban.dto.TaskCreateRequest;
import com.kanban.portifolio_kanban.dto.TaskResponse;
import com.kanban.portifolio_kanban.dto.TaskUpdateRequest;
import com.kanban.portifolio_kanban.model.TaskStatus;
import com.kanban.portifolio_kanban.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    // Cria uma nova tarefa e retorna HTTP 201 (Created) com o objeto salvo
    @PostMapping
    public ResponseEntity<TaskResponse> create(@Valid @RequestBody TaskCreateRequest request)  {
        TaskResponse created = taskService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // Lista tarefas, aceitando filtros opcionais na URL (?status=TODO&search=estudar)
    @GetMapping
    public ResponseEntity<List<TaskResponse>> list(
            @RequestParam(required = false)
            TaskStatus status,
            @RequestParam(required = false)
            String search
    ) {
        return ResponseEntity.ok(taskService.list(status, search));
    }

    // Atualiza parcialmente uma tarefa existente
    @PatchMapping("/{id}")
    public ResponseEntity<TaskResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody TaskUpdateRequest request
            ) {
        return ResponseEntity.ok(taskService.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        taskService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
