const pool = require('../config/database');
const OrdemServicoFactory = require('../patterns/OrdemServicoFactory');
const OrdemServicoTransaction = require('../patterns/OrdemServicoTransaction');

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
      const clienteId = Number(os.cliente_id ?? dados.cliente_id);
      const tecnicoId =
        os.tecnico_id !== undefined || dados.tecnico_id !== undefined
          ? Number(os.tecnico_id ?? dados.tecnico_id) || null
          : null;
      const equipamento = os.equipamento || dados.equipamento;
      const descricaoProblema =
        os.descricao_problema || dados.descricao_problema || '';
      const status = String(os.status || dados.status || 'ABERTA').toUpperCase();
      const prioridade = String(
        os.prioridade || dados.prioridade || 'MEDIA'
      ).toUpperCase();
      const valorTotal = Number(os.valor_total ?? dados.valor_total ?? 0);
      const usuarioId = req.usuario?.id || req.user?.id || null;

      if (!Number.isInteger(clienteId) || clienteId <= 0) {
        return res
          .status(400)
          .json({ erro: 'O campo cliente_id é obrigatório e deve ser válido' });
      }

      if (!equipamento) {
        return res
          .status(400)
          .json({ erro: 'O campo equipamento é obrigatório' });
      }

      if (!descricaoProblema) {
        return res
          .status(400)
          .json({ erro: 'O campo descricao_problema é obrigatório' });
      }

      const statusPermitidos = [
        'ABERTA',
        'EM_ANALISE',
        'EM_EXECUCAO',
        'CONCLUIDA',
        'CANCELADA'
      ];
      const prioridadesPermitidas = ['BAIXA', 'MEDIA', 'ALTA', 'URGENTE'];

      if (!statusPermitidos.includes(status)) {
        return res.status(400).json({
          erro: 'Status inválido',
          permitidos: statusPermitidos
        });
      }

      if (!prioridadesPermitidas.includes(prioridade)) {
        return res.status(400).json({
          erro: 'Prioridade inválida',
          permitidas: prioridadesPermitidas
        });
      }

      let osCriada;
      if (typeof OrdemServicoTransaction.criarComHistorico === 'function') {
        osCriada = await OrdemServicoTransaction.criarComHistorico(
          {
            codigo,
            cliente_id: clienteId,
            tecnico_id: tecnicoId,
            equipamento,
            descricao_problema: descricaoProblema,
            descricao_defeito: descricaoProblema,
            prioridade,
            status,
            valor_total: valorTotal,
            itens: Array.isArray(dados.itens) ? dados.itens : []
          },
          usuarioId
        );
      } else {
        const [result] = await pool.query(
          `INSERT INTO ordens_servico (
            codigo,
            cliente_id,
            tecnico_id,
            equipamento,
            descricao_problema,
            prioridade,
            status,
            valor_total
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            codigo,
            clienteId,
            tecnicoId,
            equipamento,
            descricaoProblema,
            prioridade,
            status,
            valorTotal
          ]
        );
        const [rows] = await pool.query(
          'SELECT * FROM ordens_servico WHERE id = ?',
          [result.insertId]
        );
        osCriada = rows[0];
      }

      const [rows] = await pool.query(
        'SELECT * FROM ordens_servico WHERE id = ?',
        [osCriada.id]
      );

      return res.status(201).json(rows[0] || osCriada);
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
      const status = req.body.status ? String(req.body.status).toUpperCase() : '';
      const observacao = req.body.observacao || null;
      const usuarioId = req.usuario?.id || req.user?.id || null;
      const statusPermitidos = [
        'ABERTA',
        'EM_ANALISE',
        'EM_EXECUCAO',
        'CONCLUIDA',
        'CANCELADA'
      ];

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ erro: 'ID de ordem de serviço inválido' });
      }

      if (!status || !statusPermitidos.includes(status)) {
        return res.status(400).json({
          erro: 'Status inválido',
          permitidos: statusPermitidos
        });
      }

      let atualizada;
      if (typeof OrdemServicoTransaction.atualizarStatusComHistorico === 'function') {
        atualizada = await OrdemServicoTransaction.atualizarStatusComHistorico(
          id,
          status,
          usuarioId,
          observacao
        );

        if (!atualizada) {
          return res.status(404).json({ erro: 'Ordem de serviço não encontrada' });
        }

        if (status === 'CONCLUIDA') {
          await pool.query(
            'UPDATE ordens_servico SET data_conclusao = CURRENT_TIMESTAMP WHERE id = ?',
            [id]
          );
        } else {
          await pool.query(
            'UPDATE ordens_servico SET data_conclusao = NULL WHERE id = ?',
            [id]
          );
        }
      } else {
        const dataConclusaoSql =
          status === 'CONCLUIDA' ? 'CURRENT_TIMESTAMP' : 'NULL';

        const [result] = await pool.query(
          `UPDATE ordens_servico
           SET status = ?, data_conclusao = ${dataConclusaoSql}
           WHERE id = ?`,
          [status, id]
        );

        if (result.affectedRows === 0) {
          return res.status(404).json({ erro: 'Ordem de serviço não encontrada' });
        }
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

      return res
        .status(200)
        .json({ mensagem: 'Ordem de serviço removida com sucesso' });
    } catch (err) {
      return res.status(500).json({
        erro: 'Erro ao remover ordem de serviço',
        detalhe: err.message
      });
    }
  }
}

module.exports = OrdemServicoController;
