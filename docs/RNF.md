# Requisitos Não Funcionais (RNF) — TechOS

Especificação baseada na norma **ISO/IEC 25010** para o sistema **TechOS** (Gestão de Ordens de Serviço), operando com Frontend (`HTML5`, `CSS3`, `JavaScript`), Backend/API (`Node.js` ou `PHP` via `XAMPP`) e Banco de Dados (`MySQL Server` na porta `3306`).

## 1. Adequação Funcional (Functional Suitability)
- **RNF01 — Precisão e Completude:** O sistema deve registrar, atualizar, consultar e alterar o status de Ordens de Serviço (OS), clientes, equipamentos e técnicos sem perda ou truncamento de dados válidos.
- **RNF02 — Adequação ao Domínio:** Os fluxos e campos de OS devem atender à rotina de assistência técnica e gestão de chamados.

## 2. Desempenho e Eficiência (Performance Efficiency)
- **RNF03 — Tempo de Resposta:** Consultas e operações CRUD em ambiente local (`XAMPP` / `Node.js` + `MySQL`) devem responder em até **2 segundos** sob carga normal de uso.
- **RNF04 — Utilização de Recursos:** As requisições assíncronas (`HTTP/JSON`) e consultas SQL devem evitar loops desnecessários ou retornos excessivos de dados.

## 3. Compatibilidade (Compatibility)
- **RNF05 — Coexistência e Interoperabilidade:** O Frontend deve se comunicar com o Backend por **HTTP/JSON** (verbos `GET`, `POST`, `PUT`, `DELETE`) e o Backend com o MySQL por **SQL / TCP** na porta `3306`, sem conflito de portas no ambiente local.

## 4. Usabilidade (Usability)
- **RNF06 — Operabilidade e Clareza:** As telas de cadastro, listagem e acompanhamento de OS devem apresentar rótulos claros, feedback visual de sucesso/erro e navegação intuitiva.
- **RNF07 — Acessibilidade e Responsividade:** A interface web (`HTML5`/`CSS3`) deve se adaptar a diferentes tamanhos de tela (desktop e dispositivos móveis) e manter contraste legível.

## 5. Confiabilidade (Reliability)
- **RNF08 — Integridade e Recuperação de Falhas:** Falhas de conexão com o banco ou erros de validação devem retornar mensagens tratadas ao usuário e preservar a consistência dos registros no MySQL.

## 6. Segurança (Security)
- **RNF09 — Autenticação e Controle de Acesso:** O acesso às funcionalidades administrativas e de gestão de OS deve exigir autenticação e respeitar permissões por perfil de usuário.
- **RNF10 — Proteção de Dados e Entrada:** Todas as entradas enviadas via `HTTP/JSON` e consultas SQL devem ser validadas e parametrizadas para prevenir injeção de SQL e dados malformados.

## 7. Manutenibilidade (Maintainability)
- **RNF11 — Modularidade e Padrões:** O código deve ser organizado em camadas/módulos claros, documentado e versionado no GitHub com **Conventional Commits** e issues/milestones.

## 8. Portabilidade (Portability)
- **RNF12 — Adaptabilidade:** O projeto deve ser executável em diferentes navegadores modernos e ambientes de desenvolvimento locais configurados com a stack oficial (`Node.js` ou `PHP`/`XAMPP` e `MySQL`).
