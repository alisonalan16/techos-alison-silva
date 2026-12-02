require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./config/database');
const { registrarRotasOs } = require('./routes/osRoutes');

const app = express();
const router = express.Router();

app.use(cors());
app.use(express.json());

app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ status: 'ok', database: 'conectado' });
  } catch (err) {
    res.status(500).json({ status: 'erro', database: 'indisponivel', detalhe: err.message });
  }
});

registrarRotasOs(router);
app.use('/api', router);

module.exports = app;
