package com.example.expensetracker.dto;

import com.example.expensetracker.entity.Category;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public class ExpenseRequest {

    @NotBlank(message = "Title is required")
    @Size(max = 255)
    private String title;

    @Size(max = 1000)
    private String description;

    @NotNull(message = "Amount is required")
    @DecimalMin(value = "0.01", message = "Amount must be greater than zero")
    @Digits(integer = 8, fraction = 2, message = "Amount format is invalid")
    private BigDecimal amount;

    @NotNull(message = "Category is required")
    private Category category;

    public ExpenseRequest() {}

    public String getTitle()        { return title; }
    public String getDescription()  { return description; }
    public BigDecimal getAmount()   { return amount; }
    public Category getCategory()   { return category; }

    public void setTitle(String title)             { this.title = title; }
    public void setDescription(String description) { this.description = description; }
    public void setAmount(BigDecimal amount)        { this.amount = amount; }
    public void setCategory(Category category)      { this.category = category; }
}
