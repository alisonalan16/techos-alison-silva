require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const pool = require('./config/database');
const { registrarRotasOs } = require('./routes/osRoutes');
// Se o seu authRoutes exportar uma função semelhante ou router, ajuste aqui:
// const AuthController = require('./controllers/AuthController');
// const criarRotasAuth = require('./routes/authRoutes');

const app = express();
const router = express.Router();

app.use(cors());
app.use(express.json());

// Serve os arquivos estáticos do frontend (index.html, login.html, dashboard.html, js/)
// Ajuste o path.join se a pasta views estiver na raiz do projeto (ex: path.join(__dirname, '..', 'views'))
app.use(express.static(path.join(__dirname, 'views')));

app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ status: 'ok', database: 'conectado' });
  } catch (err) {
    res.status(500).json({ status: 'erro', database: 'indisponivel', detalhe: err.message });
  }
});

// Se quiser registrar auth no mesmo router (/api/login):
// const authController = new AuthController(pool);
// criarRotasAuth(router, authController);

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
