# Contributing to Coin Taxes

Thank you for your interest in contributing to Coin Taxes! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone git@github.com:YOUR_USERNAME/coin-taxes.git`
3. Install dependencies: `pnpm install`
4. Create a branch: `git checkout -b feat/your-feature-name`

## Development Workflow

### Prerequisites

- Node.js 20.x or higher
- pnpm 9.x or higher
- Docker Desktop (for local Postgres)

### Running the Project

```bash
# Install dependencies
pnpm install

# Start the web client
pnpm dev --filter web

# Start the API server
pnpm dev --filter api

# Or use Docker Compose for the full stack
docker compose up --build
```

### Code Quality

Before submitting a pull request, ensure your code passes all checks:

```bash
# Run linters
pnpm lint

# Run tests
pnpm test

# Build all packages
pnpm turbo run build
```

### Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` — New features
- `fix:` — Bug fixes
- `chore:` — Maintenance tasks
- `refactor:` — Code refactoring
- `docs:` — Documentation changes
- `test:` — Test additions or changes
- `perf:` — Performance improvements

Example:
```
feat(web): add wallet connection modal
fix(api): resolve cost basis calculation error
chore: update dependencies
```

### Breaking Changes

Mark breaking changes with `!` after the type and explain the migration path:

```
feat(api)!: change wallet endpoint response format

BREAKING CHANGE: The /api/wallets endpoint now returns an array
of wallet objects instead of a single object. Update client code
to handle the new format.
```

## Project Structure

- `apps/web` — Next.js client with Tailwind CSS and shadcn/ui
- `apps/api` — Express API with Prisma ORM
- `packages/core` — Shared domain logic and types
- `packages/solana` — Solana RPC client wrappers
- `packages/ui` — Shared UI components

## Pull Request Process

1. **Update Documentation**: If your changes affect user-facing features or APIs, update the relevant documentation
2. **Add Tests**: Include unit or integration tests for new features and bug fixes
3. **Run Quality Checks**: Ensure `pnpm lint` and `pnpm test` pass
4. **Fill PR Template**: Complete all sections of the pull request template
5. **Request Review**: Wait for at least one code owner approval
6. **CI Must Pass**: All GitHub Actions workflows must complete successfully

## Code Style

- TypeScript only; use explicit return types on exported functions
- Prettier enforces formatting (2-space indent, single quotes, trailing semicolons)
- React components use PascalCase; hooks start with `use*`
- Express routes end with `.route.ts`
- Environment variables use `SCREAMING_SNAKE_CASE`

## Testing Guidelines

- Co-locate tests as `*.test.ts` or in `__tests__/` folders
- Prioritize coverage for:
  - Wallet parsing logic
  - Cost-basis calculations
  - Pricing cache implementations
  - Solana RPC fallback mechanisms
- Mock external services in tests
- Use descriptive test names that explain what's being tested

## Environment Variables

Copy `.env.example` files and configure:

- `SOLANA_RPC_URL` — Solana RPC endpoint
- `DATABASE_URL` — Postgres connection string
- Other service API keys as needed

Never commit `.env` or `.env.local` files.

## Getting Help

- Check existing issues and pull requests
- Review the documentation in README.md
- Ask questions in GitHub Discussions or open an issue

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
