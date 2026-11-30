# Requisitos Funcionais (RF) e Regras de Negócio (RN) — TechOS

Especificação funcional e de regras de negócio do sistema **TechOS** (Gestão de Ordens de Serviço), operando na arquitetura em 3 camadas (`HTML5`/`CSS3`/`JavaScript` no Frontend, `Node.js` ou `PHP` via `XAMPP` no Backend/API e `MySQL Server` na porta `3306` via `MySQL Workbench`).

## 1. Atores do Sistema
- **Administrador:** Gere utilizadores, clientes, técnicos, catálogos/serviços e acompanha o estado geral das Ordens de Serviço (OS).
- **Técnico:** Consulta as OS atribuídas, regista diagnósticos, atualiza o progresso/estado do atendimento e encerra a execução técnica.
- **Cliente / Solicitante:** Regista pedidos/chamados e acompanha o andamento e o estado das suas Ordens de Serviço.

## 2. Requisitos Funcionais (RF)
- **RF01 — Autenticação e Sessão:** Permitir que utilizadores autenticados acedam ao sistema com validação de credenciais e controlo de sessão.
- **RF02 — Gestão de Clientes:** Permitir cadastrar, consultar, editar e ativar/inativar registos de clientes.
- **RF03 — Gestão de Técnicos:** Permitir cadastrar, consultar, editar e gerir a disponibilidade e especialidade dos técnicos.
- **RF04 — Abertura de Ordem de Serviço (OS):** Permitir criar novas OS vinculadas a um cliente, equipamento/descrição do problema, prioridade e data de abertura.
- **RF05 — Atribuição e Atualização de OS:** Permitir atribuir um técnico responsável, registar diagnóstico/serviços executados e atualizar o estado da OS.
- **RF06 — Consulta e Filtros de OS:** Permitir listar OS e filtrar por estado, cliente, técnico ou código/identificador.
- **RF07 — Conclusão e Registo Financeiro/Técnico:** Permitir finalizar uma OS com resumo da solução aplicada, data de conclusão e valor do serviço/peças.
- **RF08 — Histórico e Rastreabilidade:** Manter o registo cronológico e o histórico de alterações de estado e atendimentos da OS.

## 3. Regras de Negócio (RN)
- **RN01 — Ciclo de Vida / Fluxo de Estados:** Uma OS deve seguir transições válidas de estado (por exemplo: `Aberta` → `Em Análise` → `Em Execução` → `Concluída`, ou `Cancelada` quando aplicável), impedindo saltos inválidos.
- **RN02 — Técnico Obrigatório na Execução:** Nenhuma OS pode avançar para `Em Execução` ou ser `Concluída` sem um técnico responsável associado.
- **RN03 — Bloqueio Após Conclusão:** Ordens de Serviço com estado `Concluída` não devem permitir alterações livres nos dados operacionais sem fluxo de reabertura ou perfil autorizado.
- **RN04 — Integridade de Dados Obrigatórios:** Não é permitido salvar uma OS sem cliente válido, descrição do problema e data de abertura.
- **RN05 — Cálculo de Valores:** O valor total da OS deve corresponder à soma dos itens/serviços lançados e descontos/acréscimos previstos, sem valores negativos.
