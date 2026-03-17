package com.example.expensetracker.config;

import com.example.expensetracker.entity.Category;
import com.example.expensetracker.entity.Expense;
import com.example.expensetracker.entity.ExpenseStatus;
import com.example.expensetracker.entity.Role;
import com.example.expensetracker.entity.User;
import com.example.expensetracker.repository.ExpenseRepository;
import com.example.expensetracker.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;

@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner seedDatabase(
            UserRepository userRepository,
            ExpenseRepository expenseRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {
            if (userRepository.count() > 0) {
                System.out.println("[DataSeeder] Skipping seed — users already exist.");
                return;
            }

            System.out.println("[DataSeeder] Seeding demo users...");

            User alice = userRepository.save(User.builder()
                    .firstName("Alice").lastName("Johnson")
                    .email("alice@company.com")
                    .password(passwordEncoder.encode("password123"))
                    .role(Role.EMPLOYEE).build());

            User bob = userRepository.save(User.builder()
                    .firstName("Bob").lastName("Smith")
                    .email("bob@company.com")
                    .password(passwordEncoder.encode("password123"))
                    .role(Role.EMPLOYEE).build());

            userRepository.save(User.builder()
                    .firstName("Carol").lastName("Williams")
                    .email("carol@company.com")
                    .password(passwordEncoder.encode("password123"))
                    .role(Role.MANAGER).build());

            expenseRepository.save(Expense.builder()
                    .user(alice).title("Team lunch")
                    .description("Lunch after sprint review")
                    .amount(new BigDecimal("47.50"))
                    .category(Category.MEALS)
                    .status(ExpenseStatus.PENDING).build());

            expenseRepository.save(Expense.builder()
                    .user(alice).title("Uber to client meeting")
                    .description("Ride to downtown office")
                    .amount(new BigDecimal("18.90"))
                    .category(Category.TRANSPORT)
                    .status(ExpenseStatus.PENDING).build());

            expenseRepository.save(Expense.builder()
                    .user(bob).title("Office supplies")
                    .description("Notebooks and pens")
                    .amount(new BigDecimal("32.00"))
                    .category(Category.SUPPLIES)
                    .status(ExpenseStatus.PENDING).build());

            System.out.println("[DataSeeder] Done!");
            System.out.println("  alice@company.com / password123 (EMPLOYEE)");
            System.out.println("  bob@company.com   / password123 (EMPLOYEE)");
            System.out.println("  carol@company.com / password123 (MANAGER)");
        };
    }
}