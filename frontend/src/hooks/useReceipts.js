// src/hooks/useReceipts.js
import { useState, useEffect } from 'react';
import { receiptService } from '../services/receiptService';

export const useReceipts = (filters = {}) => {
  const [receipts, setReceipts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState(null);

  const loadReceipts = async () => {
    try {
      setLoading(true);
      const data = await receiptService.list(filters);
      setReceipts(data.receipts);
      setPagination(data.pagination);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReceipts();
  }, [JSON.stringify(filters)]);

  const createReceipt = async (receiptData) => {
    const data = await receiptService.create(receiptData);
    await loadReceipts(); // Recarregar lista
    return data;
  };

  const cancelReceipt = async (id) => {
    await receiptService.cancel(id);
    await loadReceipts(); // Recarregar lista
  };

  return {
    receipts,
    loading,
    error,
    pagination,
    createReceipt,
    cancelReceipt,
    reload: loadReceipts
  };
};