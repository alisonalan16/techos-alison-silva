# Seleção de Linguagens e Stack Tecnológica — TechOS

## Matriz Comparativa: Node.js vs. PHP (com XAMPP)

| Critério Técnico | Node.js + Express | PHP 8 + Apache (XAMPP) |
| :--- | :--- | :--- |
| **Ecossistema e pacotes** | `npm` com vasta biblioteca para APIs REST, JWT, validação e testes automatizados. | `Composer` com pacotes maduros para autenticação, variáveis de ambiente e acesso a dados. |
| **Modelo de execução** | Event Loop assíncrono não bloqueante, adequado para múltiplas requisições concorrentes em JSON. | Modelo Request/Response tradicional sobre servidor web (Apache via XAMPP), simples de operar localmente. |
| **Integração JSON e MySQL** | Manipulação nativa de objetos JSON em JavaScript e drivers como `mysql2` / ORMs. | Suporte nativo a JSON (`json_encode`/`json_decode`) e persistência via `PDO` com prepared statements. |

## Stack Escolhida para o TechOS
- **Frontend:** HTML5 semântico, CSS3 (Flexbox e CSS Grid) e JavaScript moderno (`fetch` / `async/await`).
- **Backend e Banco de Dados:** **Node.js** (ou **PHP 8** via **XAMPP**) integrado ao **MySQL Server** (porta `3306`) gerido com **MySQL Workbench**.
- **Versionamento e Gestão:** Git, GitHub (Issues, Milestones, Projects/Kanban e Releases).

## Vinculação aos Requisitos Não Funcionais (RNF)
- **Desempenho (RNF01):** O modelo assíncrono / consultas indexadas e otimizadas ajudam a manter tempos de resposta baixos sob carga.
- **Segurança (RNF02 e RNF03):** Suporte consolidado a hash forte de senhas e tokens JWT para proteção de rotas privadas.
- **Acessibilidade e Manutenibilidade:** Arquitetura em camadas (MVC) e frontend estruturado favorecem a manutenção e o cumprimento de boas práticas de acessibilidade.
