# 💸 Smart Expense Tracker

A full stack web application for managing employee work expenses. Employees can submit expenses for approval, and managers can review, approve, or reject them — all through a clean, responsive interface.

> Built as a portfolio project to demonstrate full stack development with Java Spring Boot and React TypeScript.

---

## 📸 Screenshots

> _Screenshots will be added after the first deployment._

| Login | Dashboard | My Expenses |
|-------|-----------|-------------|
| ![Login](https://placehold.co/320x200?text=Login+Page) | ![Dashboard](https://placehold.co/320x200?text=Dashboard) | ![Expenses](https://placehold.co/320x200?text=My+Expenses) |

| New Expense | Manager Review | Review Modal |
|-------------|----------------|--------------|
| ![New Expense](https://placehold.co/320x200?text=New+Expense) | ![Review](https://placehold.co/320x200?text=Review+Page) | ![Modal](https://placehold.co/320x200?text=Review+Modal) |

---

## 🧰 Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| Java 21 | Core language |
| Spring Boot 3.2 | Application framework |
| Spring Web | REST API |
| Spring Data JPA | Database access layer |
| Spring Security | Authentication & authorization |
| PostgreSQL | Relational database |
| JWT (jjwt) | Stateless authentication tokens |
| Lombok | Boilerplate reduction |
| Maven | Build & dependency management |

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI library |
| TypeScript | Type safety |
| Vite | Build tool & dev server |
| TailwindCSS | Utility-first styling |
| Axios | HTTP client |
| React Router v6 | Client-side routing |

---

## ✨ Features

### Authentication
- User registration (new users are registered as `EMPLOYEE`)
- Login with email and password
- JWT-based stateless authentication
- Role-based access control (`EMPLOYEE` / `MANAGER`)
- Protected routes on both frontend and backend

### Employee
- Submit new expenses with title, category, amount, and description
- View all personal expense submissions
- See real-time status (Pending / Approved / Rejected)
- View manager comments on reviewed expenses

### Manager
- View all expenses submitted across the company
- Filter expenses by status (Pending, Approved, Rejected)
- Approve or reject expenses with an optional comment
- Cannot review an already-reviewed expense

### Dashboard
- Summary cards showing total, pending, approved, and rejected expenses
- Total approved amount in USD
- Employees see only their own stats; managers see company-wide stats

---

## 🗂️ Project Structure

```
smart-expense-tracker/
├── backend/                        # Spring Boot application
│   └── src/main/java/com/example/expensetracker/
│       ├── config/                 # Security config, JWT filter
│       ├── controller/             # REST controllers
│       ├── service/                # Business logic
│       ├── repository/             # JPA repositories
│       ├── entity/                 # JPA entities & enums
│       ├── dto/                    # Request / response DTOs
│       └── exception/              # Global exception handling
│
└── frontend/                       # React application
    └── src/
        ├── components/             # Reusable UI components
        ├── pages/                  # Route-level page components
        ├── services/               # Axios API calls
        ├── hooks/                  # Custom React hooks
        └── types/                  # TypeScript type definitions
```

---

## 🏛️ Architecture Overview

```
┌─────────────────────────────────┐
│         React Frontend          │
│   (Vite + TypeScript + Tailwind)│
│                                 │
│  Pages → Services → Axios API   │
└────────────────┬────────────────┘
                 │  HTTP + JWT
                 ▼
┌─────────────────────────────────┐
│       Spring Boot Backend       │
│                                 │
│  Controller → Service → Repo    │
│         Spring Security         │
│       JWT Auth Filter           │
└────────────────┬────────────────┘
                 │  JPA / SQL
                 ▼
┌─────────────────────────────────┐
│          PostgreSQL             │
│    users  ──┐                   │
│             └── expenses        │
└─────────────────────────────────┘
```

**Request flow:**
1. React sends a request with a `Bearer` JWT token in the `Authorization` header
2. Spring's `JwtAuthenticationFilter` validates the token and loads the user
3. Spring Security checks the user's role against the endpoint's access rules
4. The controller delegates to a service, which queries the database via JPA
5. A DTO is returned as JSON — entities are never exposed directly

---

## 🗄️ Database Schema

```sql
-- Users (employees and managers)
CREATE TABLE users (
    id         BIGSERIAL PRIMARY KEY,
    first_name VARCHAR(100)        NOT NULL,
    last_name  VARCHAR(100)        NOT NULL,
    email      VARCHAR(255) UNIQUE NOT NULL,
    password   VARCHAR(255)        NOT NULL,  -- BCrypt hashed
    role       VARCHAR(20)         NOT NULL DEFAULT 'EMPLOYEE',
    created_at TIMESTAMP           NOT NULL DEFAULT NOW()
);

-- Expenses
CREATE TABLE expenses (
    id               BIGSERIAL PRIMARY KEY,
    user_id          BIGINT         NOT NULL REFERENCES users(id),
    title            VARCHAR(255)   NOT NULL,
    description      TEXT,
    amount           NUMERIC(10, 2) NOT NULL,
    category         VARCHAR(50)    NOT NULL,  -- MEALS, TRANSPORT, SUPPLIES, TRAINING, ACCOMMODATION, OTHER
    status           VARCHAR(20)    NOT NULL DEFAULT 'PENDING',  -- PENDING, APPROVED, REJECTED
    manager_comment  TEXT,
    reviewer_id      BIGINT         REFERENCES users(id),
    reviewed_at      TIMESTAMP,
    created_at       TIMESTAMP      NOT NULL DEFAULT NOW(),
    updated_at       TIMESTAMP      NOT NULL DEFAULT NOW()
);
```

---

## 🔌 REST API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/api/auth/register` | Public | Register a new employee |
| `POST` | `/api/auth/login` | Public | Login and receive a JWT |

### Expenses
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/api/expenses` | Employee | Submit a new expense |
| `GET` | `/api/expenses/my` | Employee | Get own expenses |
| `GET` | `/api/expenses/my/{id}` | Employee | Get a single expense |
| `GET` | `/api/expenses/all` | Manager | Get all expenses (filter by `?status=`) |
| `PATCH` | `/api/expenses/{id}/review` | Manager | Approve or reject an expense |

### Dashboard
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/api/dashboard` | Any | Get summary stats (role-aware) |

---

## 🚀 How to Run

### Prerequisites
- Java 21+
- Node.js 18+
- PostgreSQL 14+
- Maven 3.9+

---

### 1. Database Setup

Create a PostgreSQL database and run the schema:

```bash
psql -U postgres -c "CREATE DATABASE expense_tracker;"
psql -U postgres -d expense_tracker -f backend/src/main/resources/schema.sql
```

The schema file includes optional seed data with two employees and one manager for local testing.

> **Seed credentials** (password: `password123`):
> - `alice@company.com` — Employee
> - `bob@company.com` — Employee
> - `carol@company.com` — Manager

---

### 2. Backend

```bash
cd backend
```

Edit `src/main/resources/application.yml` if your PostgreSQL credentials differ:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/expense_tracker
    username: postgres
    password: postgres
```

Then run:

```bash
mvn spring-boot:run
```

The API will start at **http://localhost:8080**

---

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will start at **http://localhost:5173**

> API calls are automatically proxied to `http://localhost:8080` via Vite's dev proxy — no CORS issues during development.

---

### 4. Docker (Optional)

A `docker-compose.yml` is included to spin up PostgreSQL locally if you don't have it installed:

```bash
docker-compose up -d
```

This starts a PostgreSQL container on port `5432` with the default credentials.

---

## 🧪 Test Accounts

Once the seed data is loaded, you can log in with:

| Email | Password | Role |
|-------|----------|------|
| `alice@company.com` | `password123` | Employee |
| `bob@company.com` | `password123` | Employee |
| `carol@company.com` | `password123` | Manager |

---

## 🔮 Future Improvements

There are several features I would add given more time:

- **Email notifications** — notify employees when their expense is reviewed
- **File attachments** — allow uploading receipts (PDF or image) to expenses
- **Pagination** — add server-side pagination for the expense tables
- **Export to CSV** — let managers export expense data for accounting
- **Manager can promote users** — assign the MANAGER role from a user management screen
- **Password reset flow** — forgot password via email link
- **Dark mode** — toggle between light and dark themes
- **Unit & integration tests** — backend tests with JUnit and MockMvc; frontend tests with Vitest
- **Docker multi-stage build** — containerise both services for easy deployment
- **CI/CD pipeline** — GitHub Actions workflow to build and test on every push

---

## 📁 Running in Production

For a production build of the frontend:

```bash
cd frontend
npm run build
```

This outputs a `dist/` folder of static files that can be served from any web server (Nginx, Vercel, etc.) or embedded into the Spring Boot JAR.

---

## 👤 Author

**[Your Name]**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [linkedin.com/in/yourprofile](https://linkedin.com/in/yourprofile)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
