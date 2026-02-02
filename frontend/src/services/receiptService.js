// src/services/receiptService.js
import api from './api';

export const receiptService = {
  // Criar recibo
  async create(receiptData) {
    const response = await api.post('/receipts', receiptData);
    return response.data;
  },

  // Listar recibos com filtros
  async list(filters = {}) {
    const params = new URLSearchParams();
    
    if (filters.sector) params.append('sector', filters.sector);
    if (filters.month) params.append('month', filters.month);
    if (filters.year) params.append('year', filters.year);
    if (filters.search) params.append('search', filters.search);
    if (filters.page) params.append('page', filters.page);
    if (filters.limit) params.append('limit', filters.limit);

    const response = await api.get(`/receipts?${params.toString()}`);
    return response.data;
  },

  // Buscar por ID
  async getById(id) {
    const response = await api.get(`/receipts/${id}`);
    return response.data;
  },

  // Cancelar recibo
  async cancel(id) {
    const response = await api.patch(`/receipts/${id}/cancel`);
    return response.data;
  }
};