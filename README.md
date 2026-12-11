# Rabet

Monorepo for Rabet, a marketplace for business services in Egypt: clients post a request for free, agencies and freelancers pay to unlock it and get in touch.

## Status

This repository is the foundation, not the product. The monorepo, the shared packages, the API shell and the design documents exist; the marketplace itself is not built yet. Right now the API serves one route, `/health`, and the web app renders a single page. The API contract and the data model were written out in `docs/` before the code, which is what this repo currently shows.

If you are looking for the part that runs, it is `apps/api` (an Express app with a health endpoint and typed env config) and `apps/web` (a Next.js app).

## Stack

| Part | What it uses |
|---|---|
| Monorepo | Turborepo 2 with pnpm 9 workspaces, Node.js 18+ |
| `apps/api` | Express 4, TypeScript, `tsx` for dev, `dotenv`, ES modules |
| `apps/web` | Next.js 16 (App Router), React 19, Tailwind CSS 4 |
| `packages/shared` | Shared constants, Zod schemas and types imported by both apps |
| `packages/eslint-config` | Shared ESLint configs for base, node and next |
| `packages/typescript-config` | Shared tsconfig files |

## Layout

```
apps/
  api/            express API
    src/app.ts    app, json middleware, GET /health
    src/index.ts  starts the server
    src/config/   env parsing with dotenv
  web/            next app
    app/          layout and page
packages/
  shared/         constants, schemas, types (APP_NAME is the only constant so far)
  eslint-config/
  typescript-config/
docs/
  ERD.md               entities and the freemium + pay-per-lead model
  API_DESIGN.md        REST contract: endpoints, payloads, auth rules
  DEVELOPER_GUIDE.md   working in the pnpm + Turborepo setup
turbo.json
pnpm-workspace.yaml
```

## Running it

```bash
pnpm install
pnpm dev
```

`pnpm dev` runs every workspace through Turborepo. To run one app:

```bash
pnpm --filter @rabet/api dev    # http://localhost:3001
pnpm --filter @rabet/web dev    # http://localhost:3000
```

Other root scripts: `pnpm build`, `pnpm lint`, `pnpm check-types`, `pnpm format`.

`apps/api` reads a `.env` file with `NODE_ENV`, `PORT` (default 3001), `DATABASE_URL` and `JWT_SECRET`. `DATABASE_URL` and `JWT_SECRET` are declared and parsed but nothing uses them yet, because there is no database layer in the repo.

Check the API is up:

```bash
curl http://localhost:3001/health
```

## Tests

None. No test runner is configured in any workspace, and there is no CI workflow.

## Design documents

The thinking behind the product is in `docs/` and is the most substantial part of this repository:

- `docs/ERD.md` (about 27 KB): the entities, their relationships and the freemium plus pay-per-lead model
- `docs/API_DESIGN.md` (about 28 KB): the REST contract, endpoint by endpoint, with JWT bearer auth on everything except the public endpoints
- `docs/DEVELOPER_GUIDE.md` (about 9 KB): how the pnpm workspaces and Turborepo tasks fit together

## Next

Implement the auth and request modules described in `API_DESIGN.md`, add Prisma with the schema from `ERD.md`, wire `DATABASE_URL`, and put a test runner in `apps/api` before the first real module lands.
