USE techos_db;

-- Upsert seguro do utilizador admin
-- Substitua o valor de senha_hash pelo hash bcrypt real antes de testar o login
INSERT INTO usuarios (nome, email, senha_hash, perfil, ativo)
VALUES (
  'Administrador TechOS',
  'admin@techos.local',
  '$2b$10$ExemploHashBcryptSubstituaPeloHashReal123456',
  'admin',
  1
)
ON DUPLICATE KEY UPDATE
  nome = VALUES(nome),
  senha_hash = VALUES(senha_hash),
  perfil = VALUES(perfil),
  ativo = VALUES(ativo);

-- Evita duplicar "Cliente Teste"
INSERT INTO clientes (nome, documento, telefone, email, endereco)
SELECT 'Cliente Teste', '000.000.000-00', '(81) 99999-9999', 'cliente.teste@techos.local', 'Rua de Teste, 100'
WHERE NOT EXISTS (
  SELECT 1
  FROM clientes
  WHERE nome = 'Cliente Teste'
     OR email = 'cliente.teste@techos.local'
     OR telefone = '(81) 99999-9999'
);

-- Verificação final
SELECT id, nome, email, perfil, ativo FROM usuarios WHERE email = 'admin@techos.local';
SELECT id, nome, telefone, email FROM clientes WHERE nome = 'Cliente Teste';
SELECT COUNT(*) AS total_usuarios FROM usuarios;
SELECT COUNT(*) AS total_clientes FROM clientes;
SELECT COUNT(*) AS total_ordens_servico FROM ordens_servico;
