package com.example.expensetracker.entity;

import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "expenses")
public class Expense {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal amount;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private Category category;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private ExpenseStatus status = ExpenseStatus.PENDING;

    @Column(name = "manager_comment", columnDefinition = "TEXT")
    private String managerComment;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reviewer_id")
    private User reviewer;

    @Column(name = "reviewed_at")
    private LocalDateTime reviewedAt;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    public Expense() {}

    private Expense(Builder b) {
        this.user        = b.user;
        this.title       = b.title;
        this.description = b.description;
        this.amount      = b.amount;
        this.category    = b.category;
        this.status      = b.status != null ? b.status : ExpenseStatus.PENDING;
    }

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    // Getters
    public Long getId()                   { return id; }
    public User getUser()                 { return user; }
    public String getTitle()              { return title; }
    public String getDescription()        { return description; }
    public BigDecimal getAmount()         { return amount; }
    public Category getCategory()         { return category; }
    public ExpenseStatus getStatus()      { return status; }
    public String getManagerComment()     { return managerComment; }
    public User getReviewer()             { return reviewer; }
    public LocalDateTime getReviewedAt()  { return reviewedAt; }
    public LocalDateTime getCreatedAt()   { return createdAt; }
    public LocalDateTime getUpdatedAt()   { return updatedAt; }

    // Setters
    public void setId(Long id)                          { this.id = id; }
    public void setUser(User user)                      { this.user = user; }
    public void setTitle(String title)                  { this.title = title; }
    public void setDescription(String description)      { this.description = description; }
    public void setAmount(BigDecimal amount)            { this.amount = amount; }
    public void setCategory(Category category)          { this.category = category; }
    public void setStatus(ExpenseStatus status)         { this.status = status; }
    public void setManagerComment(String managerComment){ this.managerComment = managerComment; }
    public void setReviewer(User reviewer)              { this.reviewer = reviewer; }
    public void setReviewedAt(LocalDateTime reviewedAt) { this.reviewedAt = reviewedAt; }
    public void setCreatedAt(LocalDateTime createdAt)   { this.createdAt = createdAt; }
    public void setUpdatedAt(LocalDateTime updatedAt)   { this.updatedAt = updatedAt; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private User user;
        private String title, description;
        private BigDecimal amount;
        private Category category;
        private ExpenseStatus status;

        public Builder user(User v)             { this.user        = v; return this; }
        public Builder title(String v)          { this.title       = v; return this; }
        public Builder description(String v)    { this.description = v; return this; }
        public Builder amount(BigDecimal v)     { this.amount      = v; return this; }
        public Builder category(Category v)     { this.category    = v; return this; }
        public Builder status(ExpenseStatus v)  { this.status      = v; return this; }
        public Expense build()                  { return new Expense(this); }
    }
}
