// App.jsx - Versão integrada com backend
import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { useReceipts } from './hooks/useReceipts';
import { useReports } from './hooks/useReports';
import Login from './components/Login';
// ... imports de ícones

const App = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState('receipts');
  const [filters, setFilters] = useState({});

  // Hooks com dados do backend
  const { 
    receipts, 
    loading: loadingReceipts, 
    createReceipt, 
    cancelReceipt 
  } = useReceipts(filters);

  const { 
    report, 
    loading: loadingReport 
  } = useReports(filters);

  // Estados para formulário
  const [newReceipt, setNewReceipt] = useState({
    payerName: '',
    payerDoc: '',
    amount: '',
    description: '',
    paymentMethod: 'pix',
    date: new Date().toISOString().split('T')[0]
  });

  // Se não autenticado, mostrar login
  if (!isAuthenticated) {
    return <Login />;
  }

  // Gerar novo recibo (agora salvando no backend)
  const handleGenerateReceipt = async () => {
    try {
      if (!newReceipt.payerName || !newReceipt.amount) {
        alert('Preencha o nome do pagador e o valor');
        return;
      }

      await createReceipt(newReceipt);
      
      // Limpar formulário
      setNewReceipt({
        payerName: '',
        payerDoc: '',
        amount: '',
        description: '',
        paymentMethod: 'pix',
        date: new Date().toISOString().split('T')[0]
      });

      alert('Recibo gerado com sucesso!');
      setCurrentView('receipts'); // Voltar para lista
    } catch (error) {
      alert('Erro ao gerar recibo: ' + error.message);
    }
  };

  // Atualizar filtros
  const updateFilters = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
  };

  // Resto do componente (UI) permanece igual...
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50 to-slate-50">
      {/* Header com botão de logout */}
      <header className="bg-gradient-to-r from-slate-800 to-slate-900 text-white shadow-xl">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-amber-500 p-2 rounded-lg">
                <FileText size={28} strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Sistema de Recibos</h1>
                <p className="text-xs text-amber-200">Automação e Controle</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-semibold">{user.name}</p>
                <p className="text-xs text-amber-200 capitalize">{user.sector}</p>
              </div>
              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Resto da UI permanece similar, mas usando dados do backend */}
    </div>
  );
};

export default App;