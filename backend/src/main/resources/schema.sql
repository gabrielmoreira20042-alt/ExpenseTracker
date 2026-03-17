-- Smart Expense Tracker - Database Schema

DROP TABLE IF EXISTS expenses;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id         BIGSERIAL PRIMARY KEY,
    first_name VARCHAR(100)        NOT NULL,
    last_name  VARCHAR(100)        NOT NULL,
    email      VARCHAR(255) UNIQUE NOT NULL,
    password   VARCHAR(255)        NOT NULL,
    role       VARCHAR(20)         NOT NULL DEFAULT 'EMPLOYEE',
    created_at TIMESTAMP           NOT NULL DEFAULT NOW()
);

CREATE TABLE expenses (
    id               BIGSERIAL PRIMARY KEY,
    user_id          BIGINT         NOT NULL REFERENCES users(id),
    title            VARCHAR(255)   NOT NULL,
    description      TEXT,
    amount           NUMERIC(10, 2) NOT NULL,
    category         VARCHAR(50)    NOT NULL,
    status           VARCHAR(20)    NOT NULL DEFAULT 'PENDING',
    manager_comment  TEXT,
    reviewer_id      BIGINT         REFERENCES users(id),
    reviewed_at      TIMESTAMP,
    created_at       TIMESTAMP      NOT NULL DEFAULT NOW(),
    updated_at       TIMESTAMP      NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_expenses_user_id ON expenses(user_id);
CREATE INDEX idx_expenses_status ON expenses(status);

-- Seed data (passwords are BCrypt of "password123")
INSERT INTO users (first_name, last_name, email, password, role) VALUES
    ('Alice', 'Johnson', 'alice@company.com',
     '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'EMPLOYEE'),
    ('Bob', 'Smith', 'bob@company.com',
     '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'EMPLOYEE'),
    ('Carol', 'Williams', 'carol@company.com',
     '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'MANAGER');

INSERT INTO expenses (user_id, title, description, amount, category, status) VALUES
    (1, 'Team lunch', 'Lunch with the dev team after sprint review', 47.50, 'MEALS', 'PENDING'),
    (1, 'Uber to client meeting', 'Ride to downtown office for client presentation', 18.90, 'TRANSPORT', 'APPROVED'),
    (2, 'Office supplies', 'Notebooks and pens for the quarter', 32.00, 'SUPPLIES', 'PENDING'),
    (2, 'Conference ticket', 'Spring I/O 2024 developer conference', 299.00, 'TRAINING', 'REJECTED');

UPDATE expenses
SET reviewer_id = 3, reviewed_at = NOW(), manager_comment = 'Approved, looks good.'
WHERE title = 'Uber to client meeting';

UPDATE expenses
SET reviewer_id = 3, reviewed_at = NOW(), manager_comment = 'Budget exceeded for this quarter, please resubmit next quarter.'
WHERE title = 'Conference ticket';
