package com.kanban.portifolio_kanban.dto;

import com.kanban.portifolio_kanban.model.TaskPriority;
import com.kanban.portifolio_kanban.model.TaskStatus;

import java.time.Instant;

public record TaskResponse(
        Long id,
        String title,
        String description,
        TaskStatus status,
        TaskPriority priority,
        Instant createdAt,
        Instant updatedAt
) {
}
