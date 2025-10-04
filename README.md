# Coin Taxes Monorepo

This Turborepo hosts the Coin Taxes platform, combining a Next.js web client and an Express API service for calculating Solana tax obligations.

## Apps

- `apps/web` – Next.js 15 UI styled with Tailwind CSS and shadcn/ui primitives.
- `apps/api` – Express API that exposes wallet ingestion and tax estimation endpoints. Prisma manages persistence against Postgres.

## Getting Started

```bash
pnpm install
pnpm dev --filter web   # start the Next.js client
pnpm dev --filter api   # run the Express API with hot reload
```

Additional scripts are available per workspace:

- `pnpm lint --filter web` – Lint the Next.js app.
- `pnpm test --filter api` – Run Vitest on the Express server.
- `pnpm turbo run build` – Produce production builds for all workspaces.
- `pnpm --filter api prisma:migrate` – Create new migrations for Postgres deployments.

## Docker Compose

The repository ships with a development docker-compose stack that provisions Postgres, the API, and the web UI. Ensure Docker Desktop is running, then execute:

```bash
docker compose up --build
```

The services expose:

- Postgres: `localhost:5432`
- API: `http://localhost:3001`
- Web: `http://localhost:3000`

Local development via `pnpm --filter api dev` automatically generates the Prisma client and syncs a SQLite database in `apps/api/dev.db`. When running under Docker, the `dev:docker` script switches the Prisma client to Postgres and applies migrations automatically, and the Next.js frontend proxies API calls through `/api/internal/*`.

Once the stack is online, run `pnpm --filter api prisma:migrate` (from your host or inside the API container) to create the initial schema or use the automated `dev:docker` script. Environment variables can be overridden via `.env` files in `apps/api`; the compose file defaults to `postgres://postgres:postgres@postgres:5432/coin_taxes?schema=public`.

## Environment Variables

Copy `.env.example` into `apps/api/.env` or `.env.local` and provide values for secrets such as `SOLANA_RPC_URL`. The API falls back to SQLite (`file:./dev.db`) when `DATABASE_URL` is omitted, and you can override it with a Postgres connection string for Docker or production. The web app proxies requests through `/api/internal/*` using the `API_BASE_URL` environment variable (defaults to `http://localhost:3001`); Docker Compose sets this to `http://api:3001` automatically.

## Shadcn Components

The web app is preconfigured with shadcn/ui tokens and utilities. Add new components via the `apps/web/components.json` manifest and place generated files under `apps/web/src/components/ui`.
