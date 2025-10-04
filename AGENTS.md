# Repository Guidelines

## Project Structure & Module Organization
- `apps/web`: Next.js client that collects Solana wallet addresses, fetches activity, and renders tax reports.
- `apps/api`: Express server; group routes under `routes/`, persistence in `services/`, and helpers in `lib/`.
- Shared logic lives in `packages/core` (domain rules), `packages/solana` (RPC clients), and `packages/ui` (presentation primitives); new cross-cutting code should ship here first.
- Static assets stay in `apps/web/public`; environment typings and schema definitions sit in `packages/core/src` to keep both apps in sync.

## Build, Test, and Development Commands
- `pnpm install` — install the full workspace from the root lockfile.
- `pnpm dev --filter web` / `pnpm dev --filter api` — run the client or API with hot reload.
- `pnpm turbo run build` — orchestrate production builds for every package in dependency order.
- `pnpm lint` — apply ESLint + Prettier rules across all workspaces.
- `pnpm test --filter web` / `pnpm test --filter api` — execute targeted unit/integration suites; use `pnpm turbo run lint test` before pushing.

## Coding Style & Naming Conventions
- TypeScript only; prefer explicit return types on exported functions.
- Prettier enforces 2-space indent, single quotes, trailing semicolons, and sorted imports via ESLint.
- React components, contexts, and Prisma models use PascalCase; hooks begin with `use*`; Express route files end with `.route.ts`; environment keys use `SCREAMING_SNAKE_CASE`.

## Testing Guidelines
- Vitest covers packages; Jest + Testing Library cover Next.js pages and Express handlers.
- Co-locate tests as `*.test.ts` or in sibling `__tests__/` folders mirroring source structure.
- Prioritize coverage for wallet parsing, cost-basis math, pricing caches, and Solana RPC fallbacks; gate PRs on `pnpm turbo run lint test`.

## Commit & Pull Request Guidelines
- Follow Conventional Commits (`feat:`, `fix:`, `chore:`, `refactor:`) so changelog automation remains clean.
- Keep commits scoped to a single concern; note breaking changes with `!` and explain migrations in the body.
- PR description must include problem statement, solution summary, linked issue, affected apps, and screenshots or sample API responses; wait for CI green and at least one code owner review.

## Configuration & Security Tips
- Track variables in `.env.example`; load secrets via untracked `.env.local` files per app.
- Store Solana RPC URLs, tax provider keys, and database credentials in the team vault; rotate quarterly.
- Use `apps/api/scripts/seed.ts` for local fixtures instead of production services, and run `pnpm audit` monthly before cutting a release.
