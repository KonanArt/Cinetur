// src/services/api.ts
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';


export const API_BASE_URL = 'http://192.168.1.118:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Injeta o token JWT em toda requisição autenticada
api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('cinetur_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Trata erros globalmente
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await SecureStore.deleteItemAsync('cinetur_token');
    }
    return Promise.reject(error);
  }
);

export default api;

// ─── Auth ───────────────────────────────────────────────
export const authAPI = {
  register: (data: { name: string; email: string; password: string; phone?: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  forgotPassword: (email: string) =>
    api.post('/auth/forgot-password', { email }),
  resetPassword: (token: string, newPassword: string) =>
    api.post('/auth/reset-password', { token, newPassword }),
};

// ─── Movies ─────────────────────────────────────────────
export const moviesAPI = {
  getAll: (search?: string) =>
    api.get('/movies', { params: search ? { search } : undefined }),
  getOne: (id: string) =>
    api.get(`/movies/${id}`),
  create: (data: any) => api.post('/movies', data),
  update: (id: string, data: any) => api.patch(`/movies/${id}`, data),
  remove: (id: string) => api.delete(`/movies/${id}`),
};

// ─── Sessions ───────────────────────────────────────────
export const sessionsAPI = {
  getAll: (movieId?: string, date?: string) =>
    api.get('/sessions', { params: { movieId, date } }),
  getOne: (id: string) => api.get(`/sessions/${id}`),
  getSeats: (id: string) => api.get(`/sessions/${id}/seats`),
  create: (data: any) => api.post('/sessions', data),
  update: (id: string, data: any) => api.patch(`/sessions/${id}`, data),
  remove: (id: string) => api.delete(`/sessions/${id}`),
};

// ─── Snacks ─────────────────────────────────────────────
export const snacksAPI = {
  getAll: (category?: string) =>
    api.get('/snacks', { params: category ? { category } : undefined }),
  getOne: (id: string) => api.get(`/snacks/${id}`),
  create: (data: any) => api.post('/snacks', data),
  update: (id: string, data: any) => api.patch(`/snacks/${id}`, data),
  remove: (id: string) => api.delete(`/snacks/${id}`),
};

// ─── Tickets ────────────────────────────────────────────
export const ticketsAPI = {
  getMyTickets: () => api.get('/tickets'),
  getOne: (id: string) => api.get(`/tickets/${id}`),
  buy: (data: { sessionId: string; seatIds: string[]; snacks?: { snackId: string; quantity: number }[] }) =>
    api.post('/tickets', data),
  cancel: (id: string) => api.patch(`/tickets/${id}/cancel`),
};

// ─── Payments ───────────────────────────────────────────
export const paymentsAPI = {
  process: (ticketId: string, method: string) =>
    api.post('/payments', { ticketId, method }),
  getByTicket: (ticketId: string) =>
    api.get(`/payments/ticket/${ticketId}`),
};

// ─── Users ──────────────────────────────────────────────
export const usersAPI = {
  getMe: () => api.get('/users/me'),
  updateMe: (data: any) => api.patch('/users/me', data),
};
