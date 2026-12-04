# Roteiro de Demonstração — Sistema TechOS

Guia prático para apresentar o funcionamento do **TechOS** (Gestão de Ordens de Serviço) na avaliação da Unidade Curricular de Desenvolvimento de Sistemas.

## 1. Visão Geral e Repositório
* Apresentar o repositório `techos-alison-silva` no GitHub, destacando a organização em 3 camadas (Frontend em HTML5/CSS3/JS, Backend em Node.js/Express e Base de Dados MySQL 8.0 `techos_db`).
* Mostrar o ficheiro `README.md` com o *badge* do CI, variáveis de ambiente e o diagrama da arquitetura (`arquitetura-techos.drawio.png`).
* Mostrar a especificação da API em `docs/openapi.yaml` e os scripts de base de dados em `docs/database/schema.sql`, `database/migrations/` e `docs/seed.sql`.

## 2. Pipeline Automatizado (GitHub Actions)
* Aceder ao separador **Actions** no GitHub e mostrar a execução mais recente do workflow `ci.yml`.
* Destacar que o pipeline sobe um container MySQL 8.0, aplica o esquema e os dados iniciais, inicia a aplicação e executa os testes automatizados.

## 3. Fluxo Funcional da Aplicação
1. **Autenticação:** Realizar o login através de `/api/login` (ou pela interface web) para obter o token JWT.
2. **Consulta e Criação (`GET` / `POST /api/os`):** Listar as ordens de serviço existentes e registar uma nova ordem de serviço.
3. **Atualização e Remoção (`PATCH` / `DELETE /api/os/{id}`):** Alterar o estado ou dados de uma ordem de serviço e remover um registo de teste.

## 4. Encerramento e Próximos Passos
* Reforçar os pontos de segurança (autenticação JWT e gestão de variáveis de ambiente) e indicar o espaço reservado para a URL pública de produção após o *deploy*.
