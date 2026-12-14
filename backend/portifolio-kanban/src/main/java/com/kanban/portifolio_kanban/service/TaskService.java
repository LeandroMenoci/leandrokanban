package com.kanban.portifolio_kanban.service;

import com.kanban.portifolio_kanban.dto.TaskCreateRequest;
import com.kanban.portifolio_kanban.dto.TaskResponse;
import com.kanban.portifolio_kanban.dto.TaskUpdateRequest;
import com.kanban.portifolio_kanban.exception.TaskNotFoundException;
import com.kanban.portifolio_kanban.model.Task;
import com.kanban.portifolio_kanban.model.TaskStatus;
import com.kanban.portifolio_kanban.repository.TaskRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class TaskService {

    private final TaskRepository taskRepository;


    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    @Transactional
    public TaskResponse create(TaskCreateRequest request){
        Task task = new Task();
        task.setTitle(request.title().trim());
        task.setDescription(request.description());
        task.setPriority(request.priority());

        Task saved = taskRepository.save(task);
        return toResponse(saved);
    }

    @Transactional
    public TaskResponse update(Long id, TaskUpdateRequest request){
        Task task = taskRepository.findById(id).orElseThrow(() -> new TaskNotFoundException(id));

        if (request.title() != null && !request.title().isBlank()) {
            task.setTitle(request.title().trim());
        }
        if (request.description() != null) {
            task.setDescription(request.description());
        }
        if (request.status() != null) {
            task.setPriority(request.priority());
        }
        if (request.priority() != null) {
            task.setPriority(request.priority());
        }

        return toResponse(task);
    }

    @Transactional
    public void delete(Long id){
        if (!taskRepository.existsById(id)) {
            throw new TaskNotFoundException(id);
        }
        taskRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public List<TaskResponse> list(TaskStatus status, String search) {
        List<Task> tasks;

        if(status != null) {
            tasks = taskRepository.findByStatusOrderByIdDesc(status);
        } else if (search != null && !search.isBlank()) {
            tasks = taskRepository.findByTitleContainingIgnoreCaseOrderByIdDesc(search.trim());
        } else  {
            tasks = taskRepository.findAll();
        }

        return tasks.stream().map(this::toResponse).toList();
    }

    private TaskResponse toResponse(Task task) {
        return new TaskResponse(
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.getStatus(),
                task.getPriority(),
                task.getCreatedAt(),
                task.getUpdatedAt()
        );
    }
}
