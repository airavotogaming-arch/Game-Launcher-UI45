# Game Launcher

A cinematic game launcher UI with a React frontend and Express API backend, backed by PostgreSQL.

## Run & Operate

Use the **Project** workflow (run button) to start both services together, or start them individually:

- Workflow `artifacts/game-launcher: web` — React frontend on port 5173 (`PORT=5173 BASE_PATH=/`)
- Workflow `artifacts/api-server: API Server` — Express API on port 8080 (`PORT=8080`)

One-off commands:
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

Required env: `DATABASE_URL` — Postgres connection string (auto-provided by Replit's built-in database; do not set manually)

## Deploy to Vercel

The project is pre-configured for Vercel via `vercel.json` at the repo root.

### What the config does
- **Frontend** — builds `artifacts/game-launcher` with Vite; output served as a static site from `artifacts/game-launcher/dist/public`
- **API** — `api/index.ts` at the repo root is a Vercel Serverless Function that wraps the Express app; all `/api/*` requests are rewritten to it

### Steps

1. **Create a cloud Postgres database** — [Neon](https://neon.tech), [Supabase](https://supabase.com), or [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres) all work. Copy the connection string.

2. **Import the repo into Vercel**
   - Go to [vercel.com/new](https://vercel.com/new) and connect your GitHub repo.
   - Vercel will detect `vercel.json` automatically; no framework preset needed.

3. **Set environment variables in Vercel dashboard**
   | Variable | Value |
   |---|---|
   | `DATABASE_URL` | Your cloud Postgres connection string |

4. **Push the DB schema** (first deploy only) — run this locally with the production `DATABASE_URL`:
   ```bash
   DATABASE_URL=<prod-url> pnpm --filter @workspace/db run push
   ```

5. **Deploy** — Vercel triggers a build automatically on every push to `main`.

### Build details (handled automatically by `vercel.json`)
- Build command: `pnpm install --frozen-lockfile && pnpm --filter @workspace/game-launcher run build`
- Output dir: `artifacts/game-launcher/dist/public`
- `BASE_PATH` and `PORT` are set automatically at build time; you do not need to add them

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
