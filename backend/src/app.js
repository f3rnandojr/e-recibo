require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Conectar ao banco
connectDB();

// Routes
app.use('/api/receipts', require('./routes/receipts'));
app.use('/api/users', require('./routes/users'));
app.use('/api/reports', require('./routes/reports'));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// Rota raiz
app.get('/', (req, res) => {
  res.json({ 
    message: 'API do Sistema de Recibos',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      users: '/api/users',
      receipts: '/api/receipts',
      reports: '/api/reports'
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});
