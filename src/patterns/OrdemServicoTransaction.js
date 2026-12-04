const dbSingleton = require('./DatabaseSingleton');
const OrdemServicoFactory = require('./OrdemServicoFactory');

class OrdemServicoTransaction {
  static _getPool() {
    if (typeof dbSingleton.getPool === 'function') return dbSingleton.getPool();
    if (typeof dbSingleton.getInstance === 'function') return dbSingleton.getInstance();
    return dbSingleton;
  }

  static async criarComHistorico(dadosEntrada, usuarioId = null) {
    const pool = this._getPool();
    const osDados = typeof OrdemServicoFactory.criar === 'function'
      ? OrdemServicoFactory.criar(dadosEntrada)
      : dadosEntrada;

    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const codigoOs = osDados.codigo || `OS-${Date.now()}`;
      const clienteId = Number(osDados.cliente_id);
      const tecnicoId =
        osDados.tecnico_id !== undefined && osDados.tecnico_id !== null
          ? Number(osDados.tecnico_id) || null
          : null;
      const equipamento = osDados.equipamento;
      const descricaoProblema =
        osDados.descricao_problema ?? osDados.descricao_defeito ?? '';
      const prioridade = String(osDados.prioridade || 'MEDIA').toUpperCase();
      const statusInicial = String(osDados.status || 'ABERTA').toUpperCase();
      const valorTotal = Number(osDados.valor_total ?? 0);

      const [osResult] = await connection.query(
        `INSERT INTO ordens_servico
          (codigo, cliente_id, tecnico_id, equipamento, descricao_problema, prioridade, status, valor_total)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          codigoOs,
          clienteId,
          tecnicoId,
          equipamento,
          descricaoProblema,
          prioridade,
          statusInicial,
          valorTotal
        ]
      );

      const osId = osResult.insertId;

      if (Array.isArray(osDados.itens) && osDados.itens.length > 0) {
        for (const item of osDados.itens) {
          await connection.query(
            `INSERT INTO itens_os (os_id, descricao, quantidade, valor_unitario)
             VALUES (?, ?, ?, ?)`,
            [osId, item.descricao, item.quantidade || 1, item.valor_unitario || 0]
          );
        }
      }

      await connection.query(
        `INSERT INTO historico_os
          (os_id, usuario_id, status_anterior, status_novo, observacao)
         VALUES (?, ?, ?, ?, ?)`,
        [osId, usuarioId, null, statusInicial, 'Abertura da ordem de serviço']
      );

      await connection.commit();

      return {
        id: osId,
        codigo: codigoOs,
        cliente_id: clienteId,
        tecnico_id: tecnicoId,
        equipamento,
        descricao_problema: descricaoProblema,
        prioridade,
        status: statusInicial,
        valor_total: valorTotal
      };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async atualizarStatusComHistorico(osId, novoStatus, usuarioId = null, observacao = null) {
    const pool = this._getPool();
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const [rows] = await connection.query(
        'SELECT id, status FROM ordens_servico WHERE id = ? FOR UPDATE',
        [osId]
      );

      if (rows.length === 0) {
        await connection.rollback();
        return null;
      }

      const statusAnterior = rows[0].status;
      const dataConclusaoSql =
        novoStatus === 'CONCLUIDA' ? 'CURRENT_TIMESTAMP' : 'NULL';

      await connection.query(
        `UPDATE ordens_servico
         SET status = ?, data_conclusao = ${dataConclusaoSql}
         WHERE id = ?`,
        [novoStatus, osId]
      );

      await connection.query(
        `INSERT INTO historico_os
          (os_id, usuario_id, status_anterior, status_novo, observacao)
         VALUES (?, ?, ?, ?, ?)`,
        [
          osId,
          usuarioId,
          statusAnterior,
          novoStatus,
          observacao || `Alteração de status para ${novoStatus}`
        ]
      );

      await connection.commit();
      return {
        id: Number(osId),
        status_anterior: statusAnterior,
        status: novoStatus
      };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }
}

module.exports = OrdemServicoTransaction;
