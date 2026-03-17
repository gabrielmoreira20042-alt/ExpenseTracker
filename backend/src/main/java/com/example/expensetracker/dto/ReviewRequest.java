package com.example.expensetracker.dto;

import com.example.expensetracker.entity.ExpenseStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class ReviewRequest {

    @NotNull(message = "Status is required")
    private ExpenseStatus status;

    @Size(max = 500)
    private String comment;

    public ReviewRequest() {}

    public ExpenseStatus getStatus() { return status; }
    public String getComment()       { return comment; }

    public void setStatus(ExpenseStatus status) { this.status = status; }
    public void setComment(String comment)      { this.comment = comment; }
}
