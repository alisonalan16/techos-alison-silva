class Usuario {
  #senhaHash;
  #email;
  #perfil;

  constructor(nome, email, senhaHash, perfil = 'USUARIO') {
    if (!nome || !nome.trim()) {
      throw new Error('Nome do usuário é obrigatório.');
    }
    this.nome = nome.trim();
    this.definirEmail(email);
    this.definirSenhaHash(senhaHash);
    this.#perfil = perfil;
  }

  get email() {
    return this.#email;
  }

  get perfil() {
    return this.#perfil;
  }

  definirEmail(email) {
    if (!email || !email.includes('@')) {
      throw new Error('E-mail inválido.');
    }
    this.#email = email.trim().toLowerCase();
  }

  definirSenhaHash(senhaHash) {
    if (!senhaHash || String(senhaHash).length < 6) {
      throw new Error('Hash de senha inválido.');
    }
    this.#senhaHash = String(senhaHash);
  }

  getSenhaHash() {
    return this.#senhaHash;
  }

  obterPermissoes() {
    return ['VISUALIZAR_PERFIL'];
  }
}

module.exports = Usuario;
