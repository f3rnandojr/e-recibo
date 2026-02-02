// src/services/userService.js
import api from './api';

export const userService = {
  // Listar usuários
  async list() {
    const response = await api.get('/users');
    return response.data;
  },

  // Criar usuário (admin)
  async create(userData) {
    const response = await api.post('/users/register', userData);
    return response.data;
  }
};