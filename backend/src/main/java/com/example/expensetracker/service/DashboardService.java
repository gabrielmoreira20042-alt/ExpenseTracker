package com.example.expensetracker.service;

import com.example.expensetracker.dto.DashboardStats;
import com.example.expensetracker.entity.ExpenseStatus;
import com.example.expensetracker.entity.Role;
import com.example.expensetracker.entity.User;
import com.example.expensetracker.repository.ExpenseRepository;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final ExpenseRepository expenseRepository;

    public DashboardService(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    public DashboardStats getStats(User currentUser) {
        if (currentUser.getRole() == Role.MANAGER) {
            return DashboardStats.builder()
                    .totalExpenses(expenseRepository.count())
                    .pendingExpenses(expenseRepository.countByStatus(ExpenseStatus.PENDING))
                    .approvedExpenses(expenseRepository.countByStatus(ExpenseStatus.APPROVED))
                    .rejectedExpenses(expenseRepository.countByStatus(ExpenseStatus.REJECTED))
                    .totalApprovedAmount(expenseRepository.sumAllApprovedAmount())
                    .build();
        }
        Long userId = currentUser.getId();
        return DashboardStats.builder()
                .totalExpenses(expenseRepository.countByUserId(userId))
                .pendingExpenses(expenseRepository.countByUserIdAndStatus(userId, ExpenseStatus.PENDING))
                .approvedExpenses(expenseRepository.countByUserIdAndStatus(userId, ExpenseStatus.APPROVED))
                .rejectedExpenses(expenseRepository.countByUserIdAndStatus(userId, ExpenseStatus.REJECTED))
                .totalApprovedAmount(expenseRepository.sumApprovedAmountByUserId(userId))
                .build();
    }
}
