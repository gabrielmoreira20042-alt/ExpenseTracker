package com.example.expensetracker.controller;

import com.example.expensetracker.dto.ExpenseRequest;
import com.example.expensetracker.dto.ExpenseResponse;
import com.example.expensetracker.dto.ReviewRequest;
import com.example.expensetracker.entity.ExpenseStatus;
import com.example.expensetracker.entity.User;
import com.example.expensetracker.service.ExpenseService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    private final ExpenseService expenseService;

    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    @PostMapping
    public ResponseEntity<ExpenseResponse> createExpense(
            @Valid @RequestBody ExpenseRequest request,
            @AuthenticationPrincipal User currentUser) {
        return ResponseEntity.status(HttpStatus.CREATED).body(expenseService.createExpense(request, currentUser));
    }

    @GetMapping("/my")
    public ResponseEntity<List<ExpenseResponse>> getMyExpenses(@AuthenticationPrincipal User currentUser) {
        return ResponseEntity.ok(expenseService.getMyExpenses(currentUser));
    }

    @GetMapping("/my/{id}")
    public ResponseEntity<ExpenseResponse> getMyExpenseById(
            @PathVariable Long id,
            @AuthenticationPrincipal User currentUser) {
        return ResponseEntity.ok(expenseService.getMyExpenseById(id, currentUser));
    }

    @GetMapping("/all")
    public ResponseEntity<List<ExpenseResponse>> getAllExpenses(
            @RequestParam(required = false) ExpenseStatus status) {
        List<ExpenseResponse> expenses = status != null
                ? expenseService.getExpensesByStatus(status)
                : expenseService.getAllExpenses();
        return ResponseEntity.ok(expenses);
    }

    @PatchMapping("/{id}/review")
    public ResponseEntity<ExpenseResponse> reviewExpense(
            @PathVariable Long id,
            @Valid @RequestBody ReviewRequest request,
            @AuthenticationPrincipal User currentUser) {
        return ResponseEntity.ok(expenseService.reviewExpense(id, request, currentUser));
    }
}
