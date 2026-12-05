# Conecta Bairro

O **Conecta Bairro** é uma aplicação web desenvolvida como projeto acadêmico da disciplina de Desenvolvimento Web 2. Seu objetivo é conectar moradores de Campinas a pequenos empreendedores locais, facilitando a divulgação e a busca por produtos e serviços oferecidos na região.

## Funcionalidades

- Cadastro de usuários.
- Login e autenticação.
- Cadastro de empreendedores e negócios.
- Dashboard exclusivo para empreendedores.
- Cadastro, edição e exclusão de produtos e serviços.
- Edição dos dados do negócio.
- Catálogo público de pequenos negócios.
- Visualização dos detalhes dos negócios.

## Tecnologias utilizadas

- Node.js
- Express
- MySQL
- EJS
- HTML
- CSS
- JavaScript
- Express Session
- Bcrypt

## Organização do projeto

- `config/`: configurações da aplicação e conexão com o banco de dados.
- `controllers/`: lógica das funcionalidades.
- `middlewares/`: middlewares de autenticação e proteção de rotas.
- `models/`: consultas e operações no banco de dados.
- `public/`: arquivos estáticos, como CSS.
- `routes/`: definição das rotas.
- `views/`: páginas renderizadas com EJS.
- `server.js`: arquivo principal da aplicação.

## Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- MySQL instalado e em execução.
- Git instalado.

### Instalação

1. Clone este repositório.
2. Instale as dependências:

   `npm install`

3. Crie um arquivo `.env` na raiz do projeto, utilizando o `.env.example` como referência.
4. Preencha as variáveis de ambiente com as configurações do seu banco de dados e da sessão.
5. Configure o banco de dados MySQL conforme a estrutura utilizada pelo projeto.
6. Inicie a aplicação:

   `npm start`

7. Acesse no navegador:

   `http://localhost:3000`

## Segurança

As credenciais e informações privadas são armazenadas em variáveis de ambiente. O arquivo `.env` não deve ser enviado ao repositório.

## Projeto acadêmico

Desenvolvido para a disciplina de Desenvolvimento Web 2 — 2026.2.