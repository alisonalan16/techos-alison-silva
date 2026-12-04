# Sistema TechOS — Gestão de Ordens de Serviço

[![TechOS CI Pipeline](https://github.com/alisonalan16/techos-alison-silva/actions/workflows/ci.yml/badge.svg)](https://github.com/alisonalan16/techos-alison-silva/actions/workflows/ci.yml)

**Aplicação em produção (HTTPS):** `[Inserir URL pública após o deploy]`

Projeto individual desenvolvido para a Unidade Curricular Desenvolvimento de Sistemas (200h / 40 Encontros — Projeto TechOS / TechServices).

## Identificação do Estudante
- **Aluno:** Alison Alan Guimarães Da Silva
- **Curso:** Técnico em Desenvolvimento de Sistemas
- **Unidade:** SENAI Belo Jardim
- **Docente:** Ryan Oliveira

## Stack e Ferramentas Utilizadas
- GitHub (Edição Web, Codespaces, Projects, Releases e GitHub Actions)
- HTML5, CSS3 e JavaScript
- Node.js, Express, JWT (`jsonwebtoken`) e `bcryptjs`
- MySQL 8.0 (`techos_db`)

## Arquitetura do Sistema (3 Camadas)
O TechOS utiliza uma arquitetura cliente-servidor em 3 camadas desacopladas:

1. **Frontend (Camada de Apresentação):** Interface web construída com HTML5, CSS3 e JavaScript, responsável pela interface do usuário e pelo envio de requisições HTTP assíncronas transportando payloads JSON (`GET`, `POST`, `PUT`, `DELETE`).
2. **Backend / API (Camada de Aplicação):** Servidor em Node.js com Express, responsável por validar regras de negócio, autenticação JWT e processar as requisições entre o navegador e o banco de dados via HTTP/JSON.
3. **Banco de Dados (Camada de Persistência):** MySQL Server (`techos_db`), comunicando-se com a API por SQL / TCP para armazenar e consultar dados.

**Diagrama do projeto:** [arquivo-techos.draiow](docs/arquivo-techos.draiow)

## Variáveis de Ambiente (.env)
Para executar o projeto em ambiente local ou em nuvem, utilize o arquivo `.env.example` como base para configurar as variáveis abaixo:

```env
APP_PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=techos_db
DB_USER=root
DB_PASS=
JWT_SECRET=substitua_por_uma_chave_secreta_forte
