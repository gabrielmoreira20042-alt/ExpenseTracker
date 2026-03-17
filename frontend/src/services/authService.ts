import api from './api';
import { AuthResponse } from '../types';

interface RegisterPayload { firstName: string; lastName: string; email: string; password: string; }
interface LoginPayload { email: string; password: string; }

export const authService = {
  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', payload);
    return response.data;
  },
  async login(payload: LoginPayload): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', payload);
    return response.data;
  },
};
