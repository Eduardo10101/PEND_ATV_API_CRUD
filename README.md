# 🚀 Product Manager API CRUD

Aplicação **Full Stack** desenvolvida para gerenciamento de produtos e categorias.

O projeto consiste em uma aplicação web com **Frontend separado do Backend**, onde o usuário consegue cadastrar, visualizar, editar e excluir produtos através de uma interface gráfica conectada a uma **API REST desenvolvida em Node.js**.

---

# 📌 Tecnologias utilizadas

## Frontend

- HTML5
- CSS3
- JavaScript Vanilla
- Fetch API

## Backend

- Node.js
- Express.js
- JavaScript
- API REST

## Banco de Dados

- MySQL
- mysql2

## Bibliotecas e ferramentas

- dotenv
- CORS
- Nodemon

---

# 🎯 Objetivo do projeto

O objetivo foi desenvolver uma aplicação CRUD completa aplicando conceitos de desenvolvimento Full Stack:

- Comunicação entre Frontend e Backend
- Criação de uma API REST
- Integração com banco de dados
- Organização de código
- Manipulação de dados
- Operações CRUD

---

# ⚙️ Funcionalidades

## 📦 Produtos

- ✅ Cadastro de produtos
- ✅ Listagem de produtos
- ✅ Atualização de produtos
- ✅ Exclusão de produtos
- ✅ Associação com categorias
- ✅ Visualização através de cards

---

## 🗂️ Categorias

- ✅ Cadastro de categorias
- ✅ Listagem de categorias
- ✅ Atualização de categorias
- ✅ Exclusão de categorias

---

# 🏗️ Arquitetura do projeto

O projeto possui uma separação entre as camadas:

```
Frontend
   |
   | Fetch API
   ↓
Backend Node.js + Express
   |
   ↓
Banco de Dados MySQL
```

---

# 📂 Estrutura de pastas

```
Product_Manager_API_CRUD

│
├── BackEnd
│
│   ├── config
│   │   └── env.js
│   │
│   ├── controllers
│   │   ├── CategoriasController.js
│   │   └── ProdutosController.js
│   │
│   ├── database
│   │   └── connection.js
│   │
│   ├── middlewares
│   │   └── errorHandler.js
│   │
│   ├── models
│   │   ├── CategoriasModel.js
│   │   └── ProdutosModel.js
│   │
│   ├── routes
│   │   ├── CategoriasRoutes.js
│   │   └── ProdutosRoutes.js
│   │
│   ├── app.js
│   ├── server.js
│   └── package.json
│
│
├── FrontEnd
│
│   ├── js
│   │   └── scripts.js
│   │
│   ├── styles
│   │   └── styles.css
│   │
│   └── index.html
│
│
└── BancoDeDados.txt
```

---

# 🔌 Endpoints da API

## Produtos

### Listar produtos

```
GET /produtos
```

### Criar produto

```
POST /produtos
```

### Atualizar produto

```
PUT /produtos/:id
```

### Excluir produto

```
DELETE /produtos/:id
```

---

## Categorias

### Listar categorias

```
GET /categorias
```

### Criar categoria

```
POST /categorias
```

### Atualizar categoria

```
PUT /categorias/:id
```

### Excluir categoria

```
DELETE /categorias/:id
```

---

# 🖥️ Interface

A aplicação possui:

- Formulário de cadastro de produtos
- Campos de informações do produto:
  - Nome
  - Descrição
  - Preço
  - Estoque
  - Marca
  - Modelo
  - Garantia
  - Categoria

- Listagem dinâmica dos produtos
- Cards personalizados
- Botões de editar e excluir
- Layout responsivo utilizando CSS

---

# 🔄 Funcionamento

Exemplo do fluxo de cadastro:

```
Usuário preenche formulário

↓

JavaScript captura os dados

↓

Fetch envia requisição POST

↓

API recebe os dados

↓

Controller processa a requisição

↓

Banco salva as informações

↓

Frontend atualiza a lista
```

---

# ▶️ Como executar o projeto

## 1. Clone o repositório

```bash
git clone https://github.com/devEduLucas/Product_Manager_API_CRUD.git
```

---

# Backend

Entre na pasta:

```bash
cd BackEnd
```

Instale as dependências:

```bash
npm install
```

Configure o arquivo:

```
.env
```

com as informações do banco de dados.

Execute o servidor:

```bash
npm start
```

ou:

```bash
node server.js
```

A API ficará disponível em:

```
http://localhost:3000
```

---

# Frontend

Abra:

```
FrontEnd/index.html
```

no navegador.

---

# 🧠 Conceitos aplicados

Durante o desenvolvimento foram utilizados:

- API REST
- CRUD completo
- Arquitetura cliente-servidor
- Express Router
- Controllers
- Models
- Middlewares
- Conexão com banco de dados
- Manipulação do DOM
- JavaScript assíncrono
- Requisições HTTP
- Integração Frontend + Backend

---

# 📚 Aprendizados

Este projeto contribuiu para evolução em:

- Desenvolvimento Backend com Node.js
- Criação de APIs
- Organização de aplicações
- Banco de dados relacionais
- Desenvolvimento Full Stack
- Integração entre diferentes camadas de uma aplicação

---

# 👨‍💻 Autor

**Eduardo Lucas**

GitHub:

https://github.com/devEduLucas
