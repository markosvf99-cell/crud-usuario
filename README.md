# User CRUD API

API RESTful construída com **Express** e **SQLite3** seguindo arquitetura em camadas.

## Tecnologias
- Node.js (ES Modules)
- Express
- SQLite3

## Estrutura de pastas

```
src/
├── config/
│   └── database.js       # Conexão e configuração do SQLite
├── routes/
│   └── user.routes.js    # Definição das rotas
├── controllers/
│   └── user.controller.js # Trata requisições e respostas HTTP
├── services/
│   └── user.service.js   # Regras de negócio
└── repositories/
    └── user.repository.js # Acesso ao banco de dados
```

## Tabela `users`

| Coluna       | Tipo    | Descrição                  |
|--------------|---------|----------------------------|
| id           | INTEGER | Chave primária (auto)       |
| name         | TEXT    | Nome do usuário             |
| email        | TEXT    | Email único                 |
| password     | TEXT    | Senha do usuário            |
| created_at   | TEXT    | Data de criação (auto)      |

## Como rodar

```bash
# Instalar dependências
npm install

# Iniciar o servidor
npm start

# Iniciar em modo watch (desenvolvimento)
npm run dev
```

## Endpoints

| Método | Rota     | Descrição               | Status de Sucesso |
|--------|----------|-------------------------|-------------------|
| GET    | /users   | Lista todos os usuários | 200 OK            |

### Exemplo de resposta — GET /users

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "João Silva",
      "email": "joao@email.com",
      "created_at": "2026-05-24 10:00:00"
    }
  ],
  "total": 1
}
```
