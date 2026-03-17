package com.example.expensetracker.service;

import com.example.expensetracker.dto.ExpenseRequest;
import com.example.expensetracker.dto.ExpenseResponse;
import com.example.expensetracker.dto.ReviewRequest;
import com.example.expensetracker.entity.Expense;
import com.example.expensetracker.entity.ExpenseStatus;
import com.example.expensetracker.entity.User;
import com.example.expensetracker.exception.ResourceNotFoundException;
import com.example.expensetracker.repository.ExpenseRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;

    public ExpenseService(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    @Transactional
    public ExpenseResponse createExpense(ExpenseRequest request, User currentUser) {
        Expense expense = Expense.builder()
                .user(currentUser)
                .title(request.getTitle())
                .description(request.getDescription())
                .amount(request.getAmount())
                .category(request.getCategory())
                .status(ExpenseStatus.PENDING)
                .build();
        return mapToResponse(expenseRepository.save(expense));
    }

    public List<ExpenseResponse> getMyExpenses(User currentUser) {
        return expenseRepository.findByUserIdOrderByCreatedAtDesc(currentUser.getId())
                .stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public ExpenseResponse getMyExpenseById(Long expenseId, User currentUser) {
        Expense expense = expenseRepository.findById(expenseId)
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found with id: " + expenseId));
        if (!expense.getUser().getId().equals(currentUser.getId())) {
            throw new AccessDeniedException("You do not have permission to view this expense");
        }
        return mapToResponse(expense);
    }

    public List<ExpenseResponse> getAllExpenses() {
        return expenseRepository.findAllByOrderByCreatedAtDesc()
                .stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public List<ExpenseResponse> getExpensesByStatus(ExpenseStatus status) {
        return expenseRepository.findByStatusOrderByCreatedAtDesc(status)
                .stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Transactional
    public ExpenseResponse reviewExpense(Long expenseId, ReviewRequest request, User reviewer) {
        Expense expense = expenseRepository.findById(expenseId)
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found with id: " + expenseId));
        if (expense.getStatus() != ExpenseStatus.PENDING) {
            throw new IllegalStateException("Only pending expenses can be reviewed");
        }
        if (request.getStatus() == ExpenseStatus.PENDING) {
            throw new IllegalArgumentException("Review status must be APPROVED or REJECTED");
        }
        expense.setStatus(request.getStatus());
        expense.setManagerComment(request.getComment());
        expense.setReviewer(reviewer);
        expense.setReviewedAt(LocalDateTime.now());
        return mapToResponse(expenseRepository.save(expense));
    }

    private ExpenseResponse mapToResponse(Expense expense) {
        return ExpenseResponse.builder()
                .id(expense.getId())
                .title(expense.getTitle())
                .description(expense.getDescription())
                .amount(expense.getAmount())
                .category(expense.getCategory())
                .status(expense.getStatus())
                .managerComment(expense.getManagerComment())
                .userId(expense.getUser().getId())
                .userFullName(expense.getUser().getFirstName() + " " + expense.getUser().getLastName())
                .reviewerId(expense.getReviewer() != null ? expense.getReviewer().getId() : null)
                .reviewerFullName(expense.getReviewer() != null
                        ? expense.getReviewer().getFirstName() + " " + expense.getReviewer().getLastName()
                        : null)
                .reviewedAt(expense.getReviewedAt())
                .createdAt(expense.getCreatedAt())
                .updatedAt(expense.getUpdatedAt())
                .build();
    }
}
