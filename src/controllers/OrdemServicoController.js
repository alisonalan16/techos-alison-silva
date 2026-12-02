const OrdemServicoFactory = require('../patterns/OrdemServicoFactory');

class OrdemServicoController {
  constructor() {
    this.ordens = [];
    this.proximoId = 1;
  }

  listarTodas() {
    return this.ordens;
  }

  criar(dados) {
    const novaOrdem = OrdemServicoFactory.criarOrdemServico({
      ...dados,
      id: this.proximoId++
    });
    this.ordens.push(novaOrdem);
    return novaOrdem;
  }

  atualizarStatus(id, novoStatus) {
    const ordem = this.ordens.find((item) => item.id === Number(id));
    if (!ordem) {
      return null;
    }
    ordem.alterarStatus(novoStatus);
    return ordem;
  }
}

module.exports = OrdemServicoController;

