USE techos_db;

-- Senha de acesso para todos os usuários abaixo: 123456
INSERT INTO usuarios (nome, email, senha_hash, perfil, ativo) VALUES
('Admin TechOS', 'admin@techos.local', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ADMIN', TRUE),
('Carlos Técnico', 'carlos.tecnico@techos.local', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'TECNICO', TRUE),
('Ana Cliente', 'ana.cliente@techos.local', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'CLIENTE', TRUE);

INSERT INTO clientes (usuario_id, nome, telefone, email, endereco, ativo) VALUES
(3, 'Indústria Pernambucana Ltda', '(81) 99999-1111', 'contato@industriapernambucana.com.br', 'Av. Industrial, 120 - Belo Jardim, PE', TRUE),
(NULL, 'Comércio Belo Jardim S/A', '(81) 98888-2222', 'ti@comerciobj.com.br', 'Rua Central, 45 - Belo Jardim, PE', TRUE);

INSERT INTO tecnicos (usuario_id, nome, especialidade, disponivel) VALUES
(2, 'Carlos Técnico', 'Redes e Servidores', TRUE),
(NULL, 'Marcos Silva', 'Hardware e Bancadas', TRUE);

INSERT INTO ordens_servico (codigo, cliente_id, tecnico_id, equipamento, descricao_problema, diagnostico, solucao, prioridade, status, valor_total, data_conclusao) VALUES
('OS-2026-0001', 1, 1, 'Servidor Dell PowerEdge T40', 'Falha intermitente na fonte e lentidão no acesso à rede local', 'Fonte secundária instável e cabo de rede degradado', 'Substituição do cabo e agendamento de troca de fonte', 'ALTA', 'EM_EXECUCAO', 350.00, NULL),
('OS-2026-0002', 2, 2, 'Workstation Lenovo ThinkStation', 'Sistema operacional não inicia após atualização', 'Setores corrompidos no armazenamento principal', 'Recuperação do sistema e limpeza de arquivos temporários', 'MEDIA', 'CONCLUIDA', 180.00, NOW()),
('OS-2026-0003', 1, NULL, 'Impressora Térmica Zebra ZD220', 'Não imprime etiquetas de expedição', NULL, NULL, 'BAIXA', 'ABERTA', 0.00, NULL);

INSERT INTO itens_os (os_id, descricao, quantidade, valor_unitario) VALUES
(1, 'Cabo de rede Cat6 blindado (5m)', 1, 80.00),
(1, 'Mão de obra técnica especializada', 1, 270.00),
(2, 'Serviço de recuperação de sistema e diagnóstico', 1, 180.00);

INSERT INTO historico_os (os_id, usuario_id, status_anterior, status_novo, observacao) VALUES
(1, 1, NULL, 'ABERTA', 'Ordem de serviço aberta na recepção'),
(1, 2, 'ABERTA', 'EM_EXECUCAO', 'Técnico assumiu o atendimento e iniciou testes'),
(2, 1, 'EM_EXECUCAO', 'CONCLUIDA', 'Atendimento finalizado e validado com o cliente'),
(3, 1, NULL, 'ABERTA', 'Aguardando alocação de técnico');
