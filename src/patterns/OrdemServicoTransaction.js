const dbSingleton = require('./DatabaseSingleton');
const OrdemServicoFactory = require('./OrdemServicoFactory');

class OrdemServicoTransaction {
  static async criarComHistorico(dadosEntrada, usuarioId = null) {
    const pool = typeof dbSingleton.getPool === 'function'
      ? dbSingleton.getPool()
      : (typeof dbSingleton.getInstance === 'function'
          ? dbSingleton.getInstance()
          : dbSingleton);

    const osDados = typeof OrdemServicoFactory.criar === 'function'
      ? OrdemServicoFactory.criar(dadosEntrada)
      : dadosEntrada;

    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const statusInicial = osDados.status || 'ABERTA';
      const codigoOs = osDados.codigo || `OS-${Date.now()}`;

      const [osResult] = await connection.query(
        `INSERT INTO ordens_servico
          (codigo, cliente_id, tecnico_id, descricao_defeito, status)
         VALUES (?, ?, ?, ?, ?)`,
        [
          codigoOs,
          osDados.cliente_id,
          osDados.tecnico_id || null,
          osDados.descricao_defeito,
          statusInicial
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
        cliente_id: osDados.cliente_id,
        tecnico_id: osDados.tecnico_id || null,
        descricao_defeito: osDados.descricao_defeito,
        status: statusInicial
      };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async atualizarStatusComHistorico(osId, novoStatus, usuarioId = null, observacao = null) {
    const pool = typeof dbSingleton.getPool === 'function'
      ? dbSingleton.getPool()
      : (typeof dbSingleton.getInstance === 'function'
          ? dbSingleton.getInstance()
          : dbSingleton);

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

      await connection.query(
        'UPDATE ordens_servico SET status = ? WHERE id = ?',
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
      return { id: Number(osId), status_anterior: statusAnterior, status: novoStatus };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }
}

module.exports = OrdemServicoTransaction;
