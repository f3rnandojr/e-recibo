require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Sector = require('../models/Sector');
const Config = require('../models/Config');

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Conectado ao MongoDB');

    // Limpar dados existentes
    await User.deleteMany({});
    await Sector.deleteMany({});
    
    console.log('🗑️  Dados anteriores limpos');

    // Criar setores
    const sectors = [
      { name: 'financeiro', description: 'Setor Financeiro' },
      { name: 'comercial', description: 'Setor Comercial' },
      { name: 'administrativo', description: 'Setor Administrativo' },
      { name: 'recursos_humanos', description: 'Recursos Humanos' },
      { name: 'ti', description: 'Tecnologia da Informação' }
    ];
    
    await Sector.insertMany(sectors);
    console.log('✅ Setores criados');

    // Criar usuário admin
    const adminUser = new User({
      name: 'Administrador',
      email: 'admin@empresa.com',
      password: 'admin123', // Será hasheado automaticamente
      sector: 'administrativo',
      role: 'admin'
    });
    
    await adminUser.save();
    console.log('✅ Usuário admin criado');

    // Criar usuários de exemplo
    const users = [
      {
        name: 'João Silva',
        email: 'joao@empresa.com',
        password: '123456',
        sector: 'financeiro',
        role: 'user'
      },
      {
        name: 'Maria Santos',
        email: 'maria@empresa.com',
        password: '123456',
        sector: 'comercial',
        role: 'user'
      },
      {
        name: 'Pedro Costa',
        email: 'pedro@empresa.com',
        password: '123456',
        sector: 'administrativo',
        role: 'user'
      }
    ];

    for (const userData of users) {
      const user = new User(userData);
      await user.save();
    }
    
    console.log('✅ Usuários de exemplo criados');

    // Resetar contador de recibos
    await Config.findOneAndUpdate(
      { key: 'nextReceiptNumber' },
      { value: 1 },
      { upsert: true }
    );
    console.log('✅ Contador de recibos resetado');

    console.log('\n========================================');
    console.log('✅ SEED CONCLUÍDO COM SUCESSO!');
    console.log('========================================');
    console.log('\n📋 DADOS DE ACESSO:\n');
    console.log('👤 Admin:');
    console.log('   Email: admin@empresa.com');
    console.log('   Senha: admin123\n');
    console.log('👤 Usuários:');
    console.log('   Email: joao@empresa.com   | Senha: 123456');
    console.log('   Email: maria@empresa.com  | Senha: 123456');
    console.log('   Email: pedro@empresa.com  | Senha: 123456');
    console.log('\n========================================\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro no seed:', error);
    process.exit(1);
  }
};

seedDatabase();
