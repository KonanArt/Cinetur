# 🎬 Cinetur — Backend API

API REST para o aplicativo de cinema **Cinetur**, construída com NestJS, Prisma e SQLite.

## Stack
- **NestJS** — Framework Node.js
- **Prisma** — ORM
- **SQLite** — Banco de dados (fácil de rodar localmente)
- **JWT** — Autenticação
- **Swagger** — Documentação automática

## Instalação e execução

```bash
# 1. Instalar dependências
npm install

# 2. Criar arquivo .env
cp .env.example .env

# 3. Gerar banco de dados e executar migrations
npx prisma migrate dev --name init

# 4. Popular banco com dados de exemplo
npx ts-node prisma/seed.ts

# 5. Iniciar em modo desenvolvimento
npm run start:dev
```

A API estará disponível em `http://localhost:3000/api`
Swagger UI em `http://localhost:3000/api/docs`

## Credenciais de teste
- **Admin:** `admin@cinetur.com` / `admin123`
- **Usuário:** `user@cinetur.com` / `user123`

## Endpoints principais

### Auth
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/auth/register` | Registrar usuário |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/forgot-password` | Solicitar reset de senha |
| POST | `/api/auth/reset-password` | Redefinir senha |

### Movies
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/movies` | Listar filmes (com busca) |
| GET | `/api/movies/:id` | Detalhes + sessões |
| POST | `/api/movies` | Criar (🔒 auth) |
| PATCH | `/api/movies/:id` | Atualizar (🔒 auth) |
| DELETE | `/api/movies/:id` | Remover (🔒 auth) |

### Sessions
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/sessions?movieId=&date=` | Listar sessões |
| GET | `/api/sessions/:id` | Detalhes da sessão |
| GET | `/api/sessions/:id/seats` | Assentos disponíveis |
| POST | `/api/sessions` | Criar (🔒 auth) |
| PATCH | `/api/sessions/:id` | Atualizar (🔒 auth) |
| DELETE | `/api/sessions/:id` | Remover (🔒 auth) |

### Tickets
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/tickets` | Meus ingressos (🔒 auth) |
| GET | `/api/tickets/:id` | Comprovante (🔒 auth) |
| POST | `/api/tickets` | Comprar ingresso (🔒 auth) |
| PATCH | `/api/tickets/:id/cancel` | Cancelar (🔒 auth) |

### Payments
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/payments` | Processar pagamento (🔒 auth) |
| GET | `/api/payments/ticket/:id` | Consultar pagamento (🔒 auth) |

### Snacks
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/snacks?category=` | Listar cardápio |
| POST | `/api/snacks` | Criar (🔒 auth) |
| PATCH | `/api/snacks/:id` | Atualizar (🔒 auth) |
| DELETE | `/api/snacks/:id` | Remover (🔒 auth) |

## Exemplo de compra completa

```bash
# 1. Login
POST /api/auth/login
{ "email": "user@cinetur.com", "password": "user123" }
# → retorna token JWT

# 2. Listar filmes
GET /api/movies

# 3. Ver sessões do filme
GET /api/sessions?movieId=<movieId>

# 4. Ver assentos disponíveis
GET /api/sessions/<sessionId>/seats

# 5. Comprar ingresso (com assentos e lanches)
POST /api/tickets   [Authorization: Bearer <token>]
{
  "sessionId": "<id>",
  "seatIds": ["<seatId1>", "<seatId2>"],
  "snacks": [{ "snackId": "<id>", "quantity": 2 }]
}
# → retorna ticket com totalAmount e qrCode

# 6. Pagar
POST /api/payments   [Authorization: Bearer <token>]
{ "ticketId": "<id>", "method": "PIX" }
# → retorna status APPROVED + ingresso CONFIRMED

# 7. Ver comprovante
GET /api/tickets/<id>   [Authorization: Bearer <token>]
```
