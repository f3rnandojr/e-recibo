// src/services/reportService.js
import api from './api';

export const reportService = {
  // Relatório geral
  async getGeneralReport(filters = {}) {
    const params = new URLSearchParams();
    
    if (filters.startDate) params.append('startDate', filters.startDate);
    if (filters.endDate) params.append('endDate', filters.endDate);
    if (filters.sector) params.append('sector', filters.sector);

    const response = await api.get(`/reports/general?${params.toString()}`);
    return response.data;
  },

  // Relatório mensal
  async getMonthlyReport(year) {
    const response = await api.get(`/reports/monthly?year=${year}`);
    return response.data;
  }
};