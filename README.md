# Express TypeScript Production REST API

Production-oriented REST API starter using Express 5, TypeScript, Joi validation, Swagger UI/OpenAPI, Jest + Supertest, Pino logging, security middleware and Docker.

## Features

- Express 5 + TypeScript strict mode
- app Layers routes/controllers/services
- Joi body, params and query validation
- Central error handling and typed `AppError`
- Helmet, CORS, compression and rate limiting
- Pino HTTP structured logging
- Graceful shutdown
- Swagger UI at `/api-docs`
- OpenAPI JSON at `/api-docs.json`
- Health endpoint at `/health`
- Jest + Supertest tests and coverage
- Docker build

## Quick start

```bash
cp .env.example .env
npm install
npm run dev
```

API: `http://localhost:3000/api/v1/orders`

Swagger: `http://localhost:3000/api-docs`

## Commands

```bash
npm run dev
npm run typecheck
npm run build
npm test
npm run test:coverage
npm run lint
npm start
```

## Docker

```bash
docker compose up --build
```

## Example requests

```bash
curl http://localhost:3000/health

curl http://localhost:3000/api/v1/orders

curl http://localhost:3000/api/v1/orders/86a7c00c-a556-4eb1-b680-0a9c63a32180

curl -X POST http://localhost:3000/api/v1/orders \
  -H "Content-Type: application/json" \
  -d '{ "orderType": "BUY", "investmentAmount": 200, "shares": [ { "symbol": "AAPL", "percentage": 60, "marketPrice": 150 }, { "symbol": "TSPL", "percentage": 40 } ] }'
```

The sample order repository is intentionally in-memory. Replace `order.service.ts` with a database/repository adapter for PostgreSQL, MySQL, MongoDB, etc.

### For production,
  - terminate TLS at a trusted reverse proxy/load balancerrestrict `CORS_ORIGIN`
  - use centralized logs/metrics, inject secrets through your platform
  - run database migrations separately from application startup.
