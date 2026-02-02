const mongoose = require('mongoose');

const receiptSchema = new mongoose.Schema({
  number: {
    type: String,
    required: true,
    unique: true
  },
  payerName: {
    type: String,
    required: true
  },
  payerDoc: {
    type: String,
    default: ''
  },
  amount: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  paymentMethod: {
    type: String,
    enum: ['pix', 'boleto', 'deposito'],
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  userName: String,  // Desnormalizado para facilitar queries
  userSector: String, // Desnormalizado para facilitar relatórios
  status: {
    type: String,
    enum: ['emitido', 'cancelado'],
    default: 'emitido'
  }
}, {
  timestamps: true
});

// Índices para melhorar performance de queries
receiptSchema.index({ number: 1 });
receiptSchema.index({ userId: 1, createdAt: -1 });
receiptSchema.index({ userSector: 1, createdAt: -1 });
receiptSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Receipt', receiptSchema);
