package com.example.expensetracker.repository;

import com.example.expensetracker.entity.Expense;
import com.example.expensetracker.entity.ExpenseStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Expense> findAllByOrderByCreatedAtDesc();
    List<Expense> findByStatusOrderByCreatedAtDesc(ExpenseStatus status);

    long countByUserId(Long userId);
    long countByUserIdAndStatus(Long userId, ExpenseStatus status);
    long countByStatus(ExpenseStatus status);

    @Query("SELECT COALESCE(SUM(e.amount), 0) FROM Expense e WHERE e.user.id = :userId AND e.status = 'APPROVED'")
    BigDecimal sumApprovedAmountByUserId(Long userId);

    @Query("SELECT COALESCE(SUM(e.amount), 0) FROM Expense e WHERE e.status = 'APPROVED'")
    BigDecimal sumAllApprovedAmount();
}
