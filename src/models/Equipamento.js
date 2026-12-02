class Equipamento {
  #numeroSerie;

  constructor(id, clienteId, modelo, numeroSerie) {
    if (!modelo || !modelo.trim()) {
      throw new Error('Modelo do equipamento é obrigatório.');
    }
    if (!numeroSerie || !numeroSerie.trim()) {
      throw new Error('Número de série é obrigatório.');
    }
    this.id = id;
    this.clienteId = clienteId;
    this.modelo = modelo.trim();
    this.#numeroSerie = numeroSerie.trim();
  }

  getNumeroSerie() {
    return this.#numeroSerie;
  }
}

module.exports = Equipamento;
