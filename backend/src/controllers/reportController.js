const Receipt = require('../models/Receipt');

// Relatório geral
exports.getGeneralReport = async (req, res) => {
  try {
    const { startDate, endDate, sector } = req.query;
    
    const query = { status: 'emitido' };
    
    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    if (sector) {
      query.userSector = sector;
    }

    // Total de recibos e valor
    const total = await Receipt.countDocuments(query);
    const totalAmount = await Receipt.aggregate([
      { $match: query },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    // Por setor
    const bySector = await Receipt.aggregate([
      { $match: query },
      { 
        $group: { 
          _id: '$userSector', 
          count: { $sum: 1 },
          amount: { $sum: '$amount' }
        } 
      }
    ]);

    // Por método de pagamento
    const byPaymentMethod = await Receipt.aggregate([
      { $match: query },
      { 
        $group: { 
          _id: '$paymentMethod', 
          count: { $sum: 1 },
          amount: { $sum: '$amount' }
        } 
      }
    ]);

    // Por usuário
    const byUser = await Receipt.aggregate([
      { $match: query },
      { 
        $group: { 
          _id: { userId: '$userId', userName: '$userName', userSector: '$userSector' },
          count: { $sum: 1 },
          amount: { $sum: '$amount' }
        } 
      },
      { $sort: { count: -1 } }
    ]);

    res.json({
      success: true,
      report: {
        total,
        totalAmount: totalAmount[0]?.total || 0,
        bySector,
        byPaymentMethod,
        byUser
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Relatório mensal
exports.getMonthlyReport = async (req, res) => {
  try {
    const { year } = req.query;
    const targetYear = year ? parseInt(year) : new Date().getFullYear();

    const receipts = await Receipt.aggregate([
      {
        $match: {
          status: 'emitido',
          createdAt: {
            $gte: new Date(`${targetYear}-01-01`),
            $lt: new Date(`${targetYear + 1}-01-01`)
          }
        }
      },
      {
        $group: {
          _id: { $month: '$createdAt' },
          count: { $sum: 1 },
          amount: { $sum: '$amount' }
        }
      },
      { $sort: { '_id': 1 } }
    ]);

    res.json({
      success: true,
      year: targetYear,
      months: receipts
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Relatório por período
exports.getReportByPeriod = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({ 
        error: 'Parâmetros obrigatórios: startDate, endDate' 
      });
    }

    const query = {
      status: 'emitido',
      createdAt: {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      }
    };

    const receipts = await Receipt.find(query)
      .sort({ createdAt: -1 })
      .select('number payerName amount paymentMethod userName userSector createdAt');

    const summary = await Receipt.aggregate([
      { $match: query },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          totalAmount: { $sum: '$amount' },
          avgAmount: { $avg: '$amount' }
        }
      }
    ]);

    res.json({
      success: true,
      period: { startDate, endDate },
      receipts,
      summary: summary[0] || { total: 0, totalAmount: 0, avgAmount: 0 }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
