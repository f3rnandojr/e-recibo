// src/hooks/useReports.js
import { useState, useEffect } from 'react';
import { reportService } from '../services/reportService';

export const useReports = (filters = {}) => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadReport = async () => {
      try {
        setLoading(true);
        const data = await reportService.getGeneralReport(filters);
        setReport(data.report);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadReport();
  }, [JSON.stringify(filters)]);

  return { report, loading, error };
};