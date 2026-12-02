const STATUS_VALIDOS = ['ABERTA', 'EM_ANDAMENTO', 'CONCLUIDA'];

class OrdemServico {
  #status;

  constructor(id, clienteId, equipamentoId, descricaoDefeito, tecnicoId = null) {
    if (!descricaoDefeito || !descricaoDefeito.trim()) {
      throw new Error('Descrição do defeito é obrigatória.');
    }
    this.id = id;
    this.clienteId = clienteId;
    this.equipamentoId = equipamentoId;
    this.tecnicoId = tecnicoId;
    this.descricaoDefeito = descricaoDefeito.trim();
    this.#status = 'ABERTA';
    this.dataAbertura = new Date().toISOString();
  }

  get status() {
    return this.#status;
  }

  alterarStatus(novoStatus) {
    const statusNormalizado = String(novoStatus).toUpperCase();
    if (!STATUS_VALIDOS.includes(statusNormalizado)) {
      throw new Error(`Status inválido: ${novoStatus}. Use ABERTA, EM_ANDAMENTO ou CONCLUIDA.`);
    }
    this.#status = statusNormalizado;
  }
}

module.exports = OrdemServico;
