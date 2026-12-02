# Sistema TechOS — Gestão de Ordens de Serviço

Projeto individual desenvolvido para a Unidade Curricular **Desenvolvimento de Sistemas** (200h / 40 Encontros — Projeto TechOS / TechServices).

## Identificação do Estudante
- **Aluno:** Alison Alan Guimarães Da Silva
- **Curso:** Técnico em Desenvolvimento de Sistemas
- **Unidade:** SENAI Belo Jardim
- **Docente:** Ryan Oliveira

## Stack Oficial
- VS Code, Git, GitHub, HTML5, CSS3, JavaScript, Node.js, PHP, XAMPP e MySQL Workbench
## Arquitetura do Sistema (3 Camadas)

O **TechOS** utiliza uma arquitetura cliente-servidor em 3 camadas desacopladas:

1. **Frontend (Camada de Apresentação):** Interface web construída com **HTML5, CSS3 e JavaScript**, responsável pela interface do usuário e pelo envio de requisições HTTP assíncronas transportando payloads **JSON** (`GET`, `POST`, `PUT`, `DELETE`).
2. **Backend / API (Camada de Aplicação):** Servidor em **Node.js** ou **PHP (via XAMPP)**, responsável por validar regras de negócio, autenticação e processar as requisições entre o navegador e o banco de dados via **HTTP/JSON**.
3. **Banco de Dados (Camada de Persistência):** **MySQL Server** (porta padrão `3306` via **XAMPP**, modelado no **MySQL Workbench**), comunicando-se com a API por **SQL / TCP** para armazenar e consultar dados.

![Diagrama de Arquitetura do TechOS](docs/arquitetura-techos.drawio.png)
## Variáveis de Ambiente (.env)

Copie o arquivo `.env.example` para `.env` na raiz do projeto e preencha os valores conforme o seu ambiente local:

```env
APP_PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=techos_db
DB_USER=root
DB_PASS=
JWT_SECRET=substitua_por_uma_chave_secreta_forte
