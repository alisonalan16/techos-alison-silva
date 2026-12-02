CREATE DATABASE IF NOT EXISTS techos_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE techos_db;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    perfil ENUM('ADMIN', 'TECNICO', 'CLIENTE') NOT NULL DEFAULT 'CLIENTE',
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NULL,
    nome VARCHAR(150) NOT NULL,
    telefone VARCHAR(30) NULL,
    email VARCHAR(150) NULL,
    endereco VARCHAR(255) NULL,
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_clientes_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

CREATE TABLE tecnicos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NULL,
    nome VARCHAR(150) NOT NULL,
    especialidade VARCHAR(120) NOT NULL,
    disponivel BOOLEAN NOT NULL DEFAULT TRUE,
    criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_tecnicos_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

CREATE TABLE ordens_servico (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(30) NOT NULL UNIQUE,
    cliente_id INT NOT NULL,
    tecnico_id INT NULL,
    equipamento VARCHAR(150) NOT NULL,
    descricao_problema TEXT NOT NULL,
    diagnostico TEXT NULL,
    solucao TEXT NULL,
    prioridade ENUM('BAIXA', 'MEDIA', 'ALTA', 'URGENTE') NOT NULL DEFAULT 'MEDIA',
    status ENUM('ABERTA', 'EM_ANALISE', 'EM_EXECUCAO', 'CONCLUIDA', 'CANCELADA') NOT NULL DEFAULT 'ABERTA',
    valor_total DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    data_abertura DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_conclusao DATETIME NULL,
    CONSTRAINT fk_os_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    CONSTRAINT fk_os_tecnico FOREIGN KEY (tecnico_id) REFERENCES tecnicos(id),
    CONSTRAINT chk_os_valor CHECK (valor_total >= 0)
);

CREATE TABLE itens_os (
    id INT AUTO_INCREMENT PRIMARY KEY,
    os_id INT NOT NULL,
    descricao VARCHAR(200) NOT NULL,
    quantidade INT NOT NULL DEFAULT 1,
    valor_unitario DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    CONSTRAINT fk_itens_os FOREIGN KEY (os_id) REFERENCES ordens_servico(id) ON DELETE CASCADE,
    CONSTRAINT chk_itens_qtd CHECK (quantidade > 0),
    CONSTRAINT chk_itens_valor CHECK (valor_unitario >= 0)
);

CREATE TABLE historico_os (
    id INT AUTO_INCREMENT PRIMARY KEY,
    os_id INT NOT NULL,
    usuario_id INT NULL,
    status_anterior VARCHAR(30) NULL,
    status_novo VARCHAR(30) NOT NULL,
    observacao TEXT NULL,
    registrado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_hist_os FOREIGN KEY (os_id) REFERENCES ordens_servico(id) ON DELETE CASCADE,
    CONSTRAINT fk_hist_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

INSERT INTO clientes (nome, telefone) VALUES ('Cliente Teste', '81999999999');
SELECT id, nome FROM clientes;