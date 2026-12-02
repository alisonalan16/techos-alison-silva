# Estimativas Técnicas e Cronograma de Sprints — TechOS

## Escala de Story Points (Fibonacci)
- **1 a 2 pts:** Cadastro simples / CRUD básico.
- **3 a 5 pts:** Tela com validações de regra de negócio e integração com a API.
- **8 pts:** Autenticação JWT, criptografia de senhas e transações SQL.
- **13 pts:** Módulo complexo que deve ser quebrado ou acompanhado de perto.

## Estimativa das User Stories (US01 a US06)

| ID | História de Usuário (Resumo) | Story Points | Sprint Alvo |
| :--- | :--- | :---: | :---: |
| **US01** | Abertura de Ordem de Serviço (cliente, equipamento e defeito) | 5 | Sprint 3 |
| **US02** | Autenticação de utilizador com geração de token JWT | 8 | Sprint 3 |
| **US03** | Cadastro e gestão de clientes | 3 | Sprint 3 |
| **US04** | Cadastro e gestão de equipamentos vinculados ao cliente | 3 | Sprint 3 |
| **US05** | Atualização de status da OS (`ABERTA`, `EM_ANDAMENTO`, `CONCLUIDA`) e encerramento | 5 | Sprint 3 / 4 |
| **US06** | Consulta, filtros e relatório/listagem de Ordens de Serviço | 5 | Sprint 3 / 4 |

## Justificativa para Histórias de 8+ Pontos
- **US02 (8 pontos):** Envolve hash seguro de credenciais (`bcrypt`/`password_hash`), validação de utilizador na base de dados, emissão e assinatura de token Bearer JWT com expiração configurada e proteção das rotas privadas via middleware.

## Distribuição Macro por Sprint
- **Sprint 1 (Encontros 01–10):** Concepção, arquitetura, RNF, Kanban, User Stories, estimativas e Release `v1.0-concepcao`.
- **Sprint 2 (Encontros 11–20):** Git avançado, POO (classes, encapsulamento, herança/polimorfismo), Design Patterns (Singleton/Factory), MVC e Release `v2.0-estrutura`.
- **Sprint 3 (Encontros 21–30):** Prototipação UI/UX, frontend responsivo, API RESTful, integração via `fetch`, JWT, testes de integração, CORS e Release `v3.0-integracao`.
- **Sprint 4 (Encontros 31–40):** Modelagem relacional MySQL/XAMPP, prepared statements, transações ACID, índices, auditoria de qualidade/Lighthouse, CI/CD, deploy HTTPS, OpenAPI/Swagger e Release `v4.0-final`.
