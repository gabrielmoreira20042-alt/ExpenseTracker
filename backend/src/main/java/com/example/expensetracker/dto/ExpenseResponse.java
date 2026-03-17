package com.example.expensetracker.dto;

import com.example.expensetracker.entity.Category;
import com.example.expensetracker.entity.ExpenseStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class ExpenseResponse {

    private Long id;
    private String title;
    private String description;
    private BigDecimal amount;
    private Category category;
    private ExpenseStatus status;
    private String managerComment;
    private Long userId;
    private String userFullName;
    private Long reviewerId;
    private String reviewerFullName;
    private LocalDateTime reviewedAt;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public ExpenseResponse() {}

    private ExpenseResponse(Builder b) {
        this.id              = b.id;
        this.title           = b.title;
        this.description     = b.description;
        this.amount          = b.amount;
        this.category        = b.category;
        this.status          = b.status;
        this.managerComment  = b.managerComment;
        this.userId          = b.userId;
        this.userFullName    = b.userFullName;
        this.reviewerId      = b.reviewerId;
        this.reviewerFullName= b.reviewerFullName;
        this.reviewedAt      = b.reviewedAt;
        this.createdAt       = b.createdAt;
        this.updatedAt       = b.updatedAt;
    }

    public Long getId()                   { return id; }
    public String getTitle()              { return title; }
    public String getDescription()        { return description; }
    public BigDecimal getAmount()         { return amount; }
    public Category getCategory()         { return category; }
    public ExpenseStatus getStatus()      { return status; }
    public String getManagerComment()     { return managerComment; }
    public Long getUserId()               { return userId; }
    public String getUserFullName()       { return userFullName; }
    public Long getReviewerId()           { return reviewerId; }
    public String getReviewerFullName()   { return reviewerFullName; }
    public LocalDateTime getReviewedAt()  { return reviewedAt; }
    public LocalDateTime getCreatedAt()   { return createdAt; }
    public LocalDateTime getUpdatedAt()   { return updatedAt; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id, userId, reviewerId;
        private String title, description, managerComment, userFullName, reviewerFullName;
        private BigDecimal amount;
        private Category category;
        private ExpenseStatus status;
        private LocalDateTime reviewedAt, createdAt, updatedAt;

        public Builder id(Long v)                    { this.id              = v; return this; }
        public Builder title(String v)               { this.title           = v; return this; }
        public Builder description(String v)         { this.description     = v; return this; }
        public Builder amount(BigDecimal v)          { this.amount          = v; return this; }
        public Builder category(Category v)          { this.category        = v; return this; }
        public Builder status(ExpenseStatus v)       { this.status          = v; return this; }
        public Builder managerComment(String v)      { this.managerComment  = v; return this; }
        public Builder userId(Long v)                { this.userId          = v; return this; }
        public Builder userFullName(String v)        { this.userFullName    = v; return this; }
        public Builder reviewerId(Long v)            { this.reviewerId      = v; return this; }
        public Builder reviewerFullName(String v)    { this.reviewerFullName= v; return this; }
        public Builder reviewedAt(LocalDateTime v)   { this.reviewedAt      = v; return this; }
        public Builder createdAt(LocalDateTime v)    { this.createdAt       = v; return this; }
        public Builder updatedAt(LocalDateTime v)    { this.updatedAt       = v; return this; }
        public ExpenseResponse build()               { return new ExpenseResponse(this); }
    }
}
