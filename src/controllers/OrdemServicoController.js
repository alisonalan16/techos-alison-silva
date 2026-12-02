const pool = require('../config/database');
const OrdemServicoFactory = require('../patterns/OrdemServicoFactory');

class OrdemServicoController {
  static async listar(req, res) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM ordens_servico ORDER BY id DESC'
      );
      return res.status(200).json(rows);
    } catch (err) {
      return res.status(500).json({
        erro: 'Erro ao buscar ordens de serviço',
        detalhe: err.message
      });
    }
  }

  static async buscarPorId(req, res) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ erro: 'ID de ordem de serviço inválido' });
      }

      const [rows] = await pool.query(
        'SELECT * FROM ordens_servico WHERE id = ?',
        [id]
      );

      if (rows.length === 0) {
        return res.status(404).json({ erro: 'Ordem de serviço não encontrada' });
      }

      return res.status(200).json(rows[0]);
    } catch (err) {
      return res.status(500).json({
        erro: 'Erro ao buscar ordem de serviço por ID',
        detalhe: err.message
      });
    }
  }

  static async criar(req, res) {
    try {
      const dados = req.body;
      const os = OrdemServicoFactory.criar
        ? OrdemServicoFactory.criar(dados)
        : dados;

      const codigo = os.codigo || `OS-${Date.now()}`;
      const titulo = os.titulo || dados.titulo;
      const descricao = os.descricao || dados.descricao || '';
      const status = os.status || dados.status || 'aberta';
      const prioridade = os.prioridade || dados.prioridade || 'media';

      if (!titulo) {
        return res.status(400).json({ erro: 'O campo título é obrigatório' });
      }

      const [result] = await pool.query(
        `INSERT INTO ordens_servico (codigo, titulo, descricao, status, prioridade)
         VALUES (?, ?, ?, ?, ?)`,
        [codigo, titulo, descricao, status, prioridade]
      );

      return res.status(201).json({
        id: result.insertId,
        codigo,
        titulo,
        descricao,
        status,
        prioridade
      });
    } catch (err) {
      return res.status(500).json({
        erro: 'Erro ao criar ordem de serviço',
        detalhe: err.message
      });
    }
  }

  static async atualizarStatus(req, res) {
    try {
      const id = Number(req.params.id);
      const { status } = req.body;
      const statusPermitidos = ['aberta', 'em_andamento', 'concluida', 'cancelada'];

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ erro: 'ID de ordem de serviço inválido' });
      }

      if (!status || !statusPermitidos.includes(status)) {
        return res.status(400).json({
          erro: 'Status inválido',
          permitidos: statusPermitidos
        });
      }

      const [result] = await pool.query(
        'UPDATE ordens_servico SET status = ? WHERE id = ?',
        [status, id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ erro: 'Ordem de serviço não encontrada' });
      }

      const [rows] = await pool.query(
        'SELECT * FROM ordens_servico WHERE id = ?',
        [id]
      );

      return res.status(200).json(rows[0]);
    } catch (err) {
      return res.status(500).json({
        erro: 'Erro ao atualizar status da ordem de serviço',
        detalhe: err.message
      });
    }
  }

  static async remover(req, res) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ erro: 'ID de ordem de serviço inválido' });
      }

      const [result] = await pool.query(
        'DELETE FROM ordens_servico WHERE id = ?',
        [id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ erro: 'Ordem de serviço não encontrada' });
      }

      return res.status(200).json({ mensagem: 'Ordem de serviço removida com sucesso' });
    } catch (err) {
      return res.status(500).json({
        erro: 'Erro ao remover ordem de serviço',
        detalhe: err.message
      });
    }
  }
}

module.exports = OrdemServicoController;
