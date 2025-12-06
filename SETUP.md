# Rabet Monorepo

This is a Turborepo-powered monorepo for the Rabet platform.

## Project Structure

```
├── apps/
│   ├── api/          # Express.js API server
│   └── web/          # Next.js web application
├── packages/
│   ├── eslint-config/      # Shared ESLint configurations
│   ├── shared/             # Shared constants, schemas, and types
│   └── typescript-config/  # Shared TypeScript configurations
```

## Getting Started

### Prerequisites

- Node.js >= 18
- pnpm 9.0.0 or higher

### Installation

```bash
pnpm install
```

### Development

Run all apps in development mode:

```bash
pnpm dev
```

This will start:

- API server on http://localhost:3001
- Web app on http://localhost:3000

### Build

Build all apps and packages:

```bash
pnpm build
```

### Linting

Run ESLint across all packages:

```bash
pnpm lint
```

### Type Checking

Run TypeScript type checking:

```bash
pnpm check-types
```

## Workspace Packages

### Apps

- **@rabet/api**: Express.js backend API
- **@rabet/web**: Next.js frontend application

### Shared Packages

- **@repo/eslint-config**: Shared ESLint configurations
- **@repo/shared**: Shared constants, schemas, and types
- **@repo/typescript-config**: Shared TypeScript configurations

## Turborepo Features

This monorepo uses Turborepo for:

- **Fast builds**: Caching and parallelization
- **Task orchestration**: Running tasks across multiple packages
- **Remote caching**: Optional remote build caching
- **Incremental builds**: Only rebuilding what changed

## Environment Variables

### API

- `PORT`: Server port (default: 3001)

### Web

See `apps/web/.env.example` for web-specific environment variables.

## Tech Stack

- **Build System**: Turborepo
- **Package Manager**: pnpm
- **Backend**: Express.js (TypeScript)
- **Frontend**: Next.js 16 + React 19
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Linting**: ESLint
- **Formatting**: Prettier
