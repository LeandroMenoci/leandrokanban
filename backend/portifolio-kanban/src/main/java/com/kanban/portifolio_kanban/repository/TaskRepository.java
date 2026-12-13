package com.kanban.portifolio_kanban.repository;

import com.kanban.portifolio_kanban.model.Task;
import com.kanban.portifolio_kanban.model.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository  extends JpaRepository<Task, Long> {

    List<Task> findByStatusOrderByIdDesc(TaskStatus status);

    List<Task> findByTitleContainingIgnoreCaseOrderByIdDesc(String title);
}
