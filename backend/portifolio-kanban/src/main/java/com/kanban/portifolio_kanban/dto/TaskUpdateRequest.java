package com.kanban.portifolio_kanban.dto;

import com.kanban.portifolio_kanban.model.TaskPriority;
import com.kanban.portifolio_kanban.model.TaskStatus;
import jakarta.validation.constraints.Size;

public record TaskUpdateRequest(

        @Size(max = 120, message = "O título deve ter no máximo 120 caracteres")
        String title,

        @Size(max = 1000, message = "A descrição deve ter no máximo 1000 caracteres")
        String description,
        TaskStatus status,
        TaskPriority priority
) {
}
