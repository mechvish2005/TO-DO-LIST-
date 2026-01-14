package com.example.backend;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "todos")
@Schema(description = "Todo item model")
public class Todo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "Unique identifier of the todo", example = "1")
    private Long id;

    @Schema(description = "Title of the todo", example = "Buy groceries")
    private String title;

    @Schema(description = "Description of the todo", example = "Need to buy milk and bread")
    private String description;

    @Schema(description = "Completion status of the todo", example = "false")
    private boolean completed;

    @Schema(description = "Due date of the todo", example = "2023-12-31")
    private String dueDate;

    @Schema(description = "Priority of the todo", example = "high")
    private String priority;

    @Schema(description = "Category of the todo", example = "shopping")
    private String category;

    @Schema(description = "Creation timestamp", example = "2023-12-19T10:00:00Z")
    private String createdAt;

    public Todo() {}

    public Todo(String title, String description, boolean completed, String dueDate, String priority, String category, String createdAt) {
        this.title = title;
        this.description = description;
        this.completed = completed;
        this.dueDate = dueDate;
        this.priority = priority;
        this.category = category;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }

    public String getDueDate() {
        return dueDate;
    }

    public void setDueDate(String dueDate) {
        this.dueDate = dueDate;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(String createdAt) {
        this.createdAt = createdAt;
    }
}