export type Role = 'EMPLOYEE' | 'MANAGER';
export type ExpenseStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type Category = 'MEALS' | 'TRANSPORT' | 'SUPPLIES' | 'TRAINING' | 'ACCOMMODATION' | 'OTHER';

export interface User {
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
}

export interface AuthResponse {
  token: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
}

export interface Expense {
  id: number;
  title: string;
  description: string | null;
  amount: number;
  category: Category;
  status: ExpenseStatus;
  managerComment: string | null;
  userId: number;
  userFullName: string;
  reviewerId: number | null;
  reviewerFullName: string | null;
  reviewedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseRequest {
  title: string;
  description: string;
  amount: number | string;
  category: Category | '';
}

export interface ReviewRequest {
  status: 'APPROVED' | 'REJECTED';
  comment: string;
}

export interface DashboardStats {
  totalExpenses: number;
  pendingExpenses: number;
  approvedExpenses: number;
  rejectedExpenses: number;
  totalApprovedAmount: number;
}
