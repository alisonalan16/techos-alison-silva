const dbSingleton = require('./DatabaseSingleton');
const OrdemServicoFactory = require('./OrdemServicoFactory');

class OrdemServicoTransaction {
  static async criarComHistorico(dadosEntrada, usuarioId = null) {
    // Se o seu DatabaseSingleton exportar uma instância ou classe com getInstance()/getPool(), ajuste aqui:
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
}

module.exports = OrdemServicoTransaction;
