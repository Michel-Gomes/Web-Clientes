# 🌐 Web-Clientes

O **Web-Clientes** é uma aplicação frontend desenvolvida em **Angular**, responsável pela interface de gerenciamento de clientes.

A aplicação se comunica com uma **API REST desenvolvida em Java com Spring Boot**, permitindo realizar operações de cadastro, listagem, atualização e exclusão de clientes.

Este projeto demonstra a integração entre **frontend e backend**, utilizando requisições HTTP para consumir os endpoints da API e apresentar os dados ao usuário.

---

# 🚀 Tecnologias Utilizadas

- Angular  
- TypeScript  
- HTML  
- CSS  
- Consumo de API REST  

---

# ⚙ Funcionalidades

A aplicação permite realizar as seguintes operações:

- 📋 Listagem de clientes  
- ➕ Cadastro de novos clientes  
- ✏ Atualização de dados dos clientes  
- ❌ Exclusão de clientes  
- 🔗 Comunicação com API backend  

---

# 🔗 Integração com Backend

O frontend consome os endpoints da **API de Clientes**, responsável pelas regras de negócio e persistência de dados no banco.

📌 Repositório da API:

https://github.com/Michel-Gomes/Api-Clientes

---

# 🧠 Arquitetura da Aplicação

```
Angular (Frontend)
        │
        ▼
Spring Boot API (Backend)
        │
        ▼
PostgreSQL (Banco de Dados)
```

Essa arquitetura permite separar responsabilidades entre:

- **Frontend:** interface e interação do usuário  
- **Backend:** regras de negócio e processamento de dados  
- **Banco de dados:** armazenamento das informações  

---

# 📂 Estrutura do Projeto

```
📦 web-clientes
 ┣ 📂 app.html
 ┣ 📂 app.ts

```

---

# ▶ Como Executar o Projeto

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/Michel-Gomes/web-clientes.git
```

### 2️⃣ Instalar dependências

```bash
npm install
```

### 3️⃣ Executar o projeto

```bash
ng s -o
```

A aplicação estará disponível em:

```
http://localhost:4200
```

---

# 💡 Objetivo do Projeto

Este projeto foi desenvolvido com foco em **prática de desenvolvimento frontend com Angular e integração com API REST em Java**, demonstrando a construção de uma aplicação **full stack com comunicação entre frontend, backend e banco de dados**.
