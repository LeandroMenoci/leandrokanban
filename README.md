# Kanban Pessoal — Full-Stack Task Manager

Aplicação full-stack de gerenciamento de tarefas no estilo Kanban desenvolvida para portfólio, combinando uma **API REST em Java 25 + Spring Boot** com **frontend em Next.js (App Router + TypeScript)** e persistência em **PostgreSQL**.

## Demonstração em Produção

* **Frontend (Vercel):** https://leandrokanban.vercel.app
* **Backend API (Render):** https://leandrokanban-api.onrender.com
* **Banco de Dados:** PostgreSQL gerenciado no **Neon**

> **Nota sobre o plano gratuito do Render:** a instância da API entra em hibernação após períodos de inatividade. A primeira requisição pode levar cerca de 50 segundos para acordar o servidor.

---

## Arquitetura e Tecnologias

```text
leandrokanban/
├── backend/
│   ├── Dockerfile
│   └── portifolio-kanban/      # API Spring Boot (Java 25 + Maven)
└── frontend/                   # Aplicação Next.js (App Router + TypeScript)
```

### Backend
* **Java 25** & **Spring Boot 4.2.0**
* **Spring Web** (API RESTful)
* **Spring Data JPA** & **Hibernate 7.4.15**
* **Jakarta Bean Validation** (`@Valid`)
* **PostgreSQL 18** (Neon)
* **Tratamento global de erros** com `@RestControllerAdvice`
* **CORS dinâmico** configurado por variável de ambiente (`FRONTEND_URL`)
* **Docker** (build multi-stage com `eclipse-temurin:25-jdk` / `25-jre` e flags de memória para containers de 512 MB)

### Frontend
* **Next.js** (App Router) & **React**
* **TypeScript**
* **Tailwind CSS**
* Integração com a API via `NEXT_PUBLIC_API_URL`

---

## Funcionalidades

* Criar tarefas com **título**, **descrição opcional** e **prioridade** (`LOW`, `MEDIUM`, `HIGH`).
* Listar tarefas organizadas em três colunas: **A fazer**, **Em andamento** e **Concluído**.
* Buscar tarefas por título.
* Mover tarefas entre colunas (`PATCH /api/tasks/{id}`).
* Excluir tarefas (`DELETE /api/tasks/{id}`).
* Persistência completa no PostgreSQL com validação de dados e feedback de erro.

---

## Endpoints da API (`/api/tasks`)

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/api/tasks` | Lista todas as tarefas (suporta filtro por título) |
| `POST` | `/api/tasks` | Cria uma nova tarefa |
| `PATCH` | `/api/tasks/{id}` | Atualiza dados ou altera a coluna/status da tarefa |
| `DELETE` | `/api/tasks/{id}` | Remove uma tarefa pelo ID |

---

## Variáveis de Ambiente

### Backend (Render)
| Variável | Descrição | Exemplo |
| :--- | :--- | :--- |
| `SPRING_DATASOURCE_URL` | URL JDBC do PostgreSQL (Neon) | `jdbc:postgresql://<host>/neondb?sslmode=require` |
| `SPRING_DATASOURCE_USERNAME` | Usuário do banco | `neondb_owner` |
| `SPRING_DATASOURCE_PASSWORD` | Senha do banco | *(definir no painel)* |
| `FRONTEND_URL` | Origem(ns) permitida(s) no CORS, separadas por vírgula (sem barra `/` no final) | `https://leandrokanban.vercel.app,http://localhost:3000` |
| `PORT` | Porta HTTP injetada pelo Render | `10000` *(fallback local: `8080`)* |

### Frontend (Vercel)
| Variável | Descrição | Exemplo |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | URL base da API (sem barra `/` no final) | `https://leandrokanban-api.onrender.com` |

---

## Como Executar Localmente

### Pré-requisitos
* **Java 25+**
* **Node.js 20+**
* **PostgreSQL** rodando localmente (ou string de conexão do Neon)

### 1. Clonar o repositório
```bash
git clone [https://github.com/LeandroMenoci/leandrokanban.git](https://github.com/LeandroMenoci/leandrokanban.git)
cd leandrokanban
```

### 2. Subir o Backend
```bash
cd backend/portifolio-kanban
```
Configure as variáveis de ambiente de conexão ao banco (`SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`) e execute:
```bash
./mvnw spring-boot:run
```
*(No Windows PowerShell, use `.\mvnw.cmd spring-boot:run`.)*

A API ficará disponível em `http://localhost:8080`.

### 3. Subir o Frontend
Em outro terminal:
```bash
cd frontend
npm install
```
Crie o arquivo `.env.local` dentro de `frontend/`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```
E inicie o servidor de desenvolvimento:
```bash
npm run dev
```
O frontend ficará disponível em `http://localhost:3000`.

---

## Deploy

* **Backend:** Web Service **Docker** no **Render** com `Root Directory` = `backend`.
* **Frontend:** Projeto **Next.js** na **Vercel** com `Root Directory` = `frontend`.
* **Banco de Dados:** Instância PostgreSQL no **Neon**.

---

## Autor

**Leandro Menoci**
* GitHub: [@LeandroMenoci](https://github.com/LeandroMenoci)
