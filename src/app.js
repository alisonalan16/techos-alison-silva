require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const pool = require('./config/database');
const AuthController = require('./controllers/AuthController');
const authRoutes = require('./routes/authRoutes');
const { registrarRotasOs } = require('./routes/osRoutes');

const app = express();
const router = express.Router();

app.use(cors());
app.use(express.json());

// Serve os arquivos estáticos do frontend (index.html, login.html, dashboard.html, js/)
// Se a pasta views estiver na raiz do projeto e este arquivo em src/, troque para path.join(__dirname, '..', 'views')
app.use(express.static(path.join(__dirname, 'views')));

app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ status: 'ok', database: 'conectado' });
  } catch (err) {
    res.status(500).json({ status: 'erro', database: 'indisponivel', detalhe: err.message });
  }
});

// Registra a rota de autenticação (/api/login)
const authController = new AuthController(pool);
if (typeof authRoutes === 'function') {
  if (authRoutes.length >= 2) {
    authRoutes(router, authController);
  } else {
    authRoutes(router);
  }
} else if (authRoutes && typeof authRoutes.use === 'function') {
  router.use(authRoutes);
}

// Registra as rotas de Ordens de Serviço (/api/os)
registrarRotasOs(router);

app.use('/api', router);

// 404 para rotas não encontradas
app.use((req, res) => {
  res.status(404).json({
    sucesso: false,
    mensagem: 'Rota não encontrada.',
    dados: null
  });
});

// Tratamento centralizado de erros
app.use((err, req, res, next) => {
  console.error('Erro na aplicação:', err);
  res.status(500).json({
    sucesso: false,
    mensagem: 'Erro interno no servidor.',
    dados: null
  });
});

module.exports = app;
