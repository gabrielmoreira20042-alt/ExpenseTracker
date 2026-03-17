import api from './api';
import { Expense, ExpenseRequest, ReviewRequest, DashboardStats } from '../types';

export const expenseService = {
  async createExpense(payload: ExpenseRequest): Promise<Expense> {
    const response = await api.post<Expense>('/expenses', payload);
    return response.data;
  },
  async getMyExpenses(): Promise<Expense[]> {
    const response = await api.get<Expense[]>('/expenses/my');
    return response.data;
  },
  async getAllExpenses(status?: string): Promise<Expense[]> {
    const params = status ? { status } : {};
    const response = await api.get<Expense[]>('/expenses/all', { params });
    return response.data;
  },
  async reviewExpense(id: number, payload: ReviewRequest): Promise<Expense> {
    const response = await api.patch<Expense>(`/expenses/${id}/review`, payload);
    return response.data;
  },
  async getDashboardStats(): Promise<DashboardStats> {
    const response = await api.get<DashboardStats>('/dashboard');
    return response.data;
  },
};
