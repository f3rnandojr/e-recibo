const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ MongoDB conectado com sucesso!');
    
    // Inicializar configurações padrão
    await initializeConfig();
  } catch (error) {
    console.error('❌ Erro ao conectar MongoDB:', error.message);
    process.exit(1);
  }
};

const initializeConfig = async () => {
  const Config = require('../models/Config');
  
  const defaultConfigs = [
    {
      key: 'nextReceiptNumber',
      value: 1,
      description: 'Próximo número de recibo a ser gerado'
    },
    {
      key: 'companyName',
      value: 'Sua Empresa Ltda',
      description: 'Nome da empresa para recibos'
    },
    {
      key: 'companyDoc',
      value: '00.000.000/0001-00',
      description: 'CNPJ da empresa'
    },
    {
      key: 'companyAddress',
      value: 'Rua Exemplo, 123 - Cidade/Estado',
      description: 'Endereço da empresa'
    },
    {
      key: 'companyLogo',
      value: null,
      description: 'URL ou base64 da logo da empresa'
    },
    {
      key: 'appLogo',
      value: null,
      description: 'URL ou base64 da logo da aplicação'
    }
  ];

  for (const config of defaultConfigs) {
    await Config.findOneAndUpdate(
      { key: config.key },
      config,
      { upsert: true, new: true }
    );
  }
  
  console.log('✅ Configurações inicializadas');
};

module.exports = connectDB;
