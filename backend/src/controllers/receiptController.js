const Receipt = require('../models/Receipt');
const Config = require('../models/Config');

// Criar novo recibo
exports.createReceipt = async (req, res) => {
  try {
    const { payerName, payerDoc, amount, description, paymentMethod, date } = req.body;

    // Validação
    if (!payerName || !amount || !description || !paymentMethod) {
      return res.status(400).json({ 
        error: 'Campos obrigatórios: payerName, amount, description, paymentMethod' 
      });
    }

    // Buscar e incrementar número do recibo
    const configNumber = await Config.findOneAndUpdate(
      { key: 'nextReceiptNumber' },
      { $inc: { value: 1 } },
      { new: true, upsert: true }
    );

    const receiptNumber = String(configNumber.value - 1).padStart(4, '0');

    // Criar recibo
    const receipt = new Receipt({
      number: receiptNumber,
      payerName,
      payerDoc: payerDoc || '',
      amount: parseFloat(amount),
      description,
      paymentMethod,
      date: date || new Date(),
      userId: req.user._id,
      userName: req.user.name,
      userSector: req.user.sector
    });

    await receipt.save();

    res.status(201).json({
      success: true,
      receipt
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Listar recibos com filtros
exports.getReceipts = async (req, res) => {
  try {
    const { sector, month, year, search, page = 1, limit = 50 } = req.query;
    
    const query = { status: 'emitido' };

    // Filtros
    if (sector) query.userSector = sector;
    
    if (month && year) {
      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0, 23, 59, 59);
      query.createdAt = { $gte: startDate, $lte: endDate };
    }

    if (search) {
      query.$or = [
        { payerName: { $regex: search, $options: 'i' } },
        { number: { $regex: search, $options: 'i' } }
      ];
    }

    const receipts = await Receipt.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Receipt.countDocuments(query);

    res.json({
      success: true,
      receipts,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Buscar recibo por ID
exports.getReceiptById = async (req, res) => {
  try {
    const receipt = await Receipt.findById(req.params.id);
    
    if (!receipt) {
      return res.status(404).json({ error: 'Recibo não encontrado' });
    }

    res.json({ success: true, receipt });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Cancelar recibo
exports.cancelReceipt = async (req, res) => {
  try {
    const receipt = await Receipt.findById(req.params.id);
    
    if (!receipt) {
      return res.status(404).json({ error: 'Recibo não encontrado' });
    }

    // Apenas admin ou o próprio usuário pode cancelar
    if (req.user.role !== 'admin' && receipt.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Sem permissão' });
    }

    receipt.status = 'cancelado';
    await receipt.save();

    res.json({ success: true, receipt });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
