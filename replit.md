# Criminal Network Analysis

An investigative intelligence dashboard for exploring source-backed relationships across interconnected cases.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/criminal-network-analysis/` — React/Vite dashboard and route-level screens.
- `artifacts/api-server/src/lib/network-data.ts` — seeded SIH demo graph, entities, evidence, cases, and activity.
- `artifacts/api-server/src/routes/intelligence.ts` — dashboard, graph, entity, case, audit, demo seed, and copilot endpoints.
- `lib/api-spec/openapi.yaml` — source of truth for the API contract.
- `lib/db/src/schema/network.ts` — PostgreSQL tables for cases, entities, relationships, evidence, and audit events.
- `artifacts/criminal-network-analysis/src/index.css` — shared dark operations-room theme and motion utilities.

## Architecture decisions

- The product uses "priority score" and "bridge candidate" language and never labels a person guilty or criminal.
- The OpenAPI contract is the source of truth; frontend hooks and server validators are generated from it.
- The demo graph includes a hidden cross-community bridge so explainable graph exploration works on first load.
- Graph nodes expose deterministic coordinates so the initial dashboard is stable and readable while remaining interactive.

## Product

- Overview dashboard with graph topology, month-by-month filtering, node removal simulation, priority subjects, and recent audit activity.
- Entity intelligence view with search, type filters, confidence scores, evidence chains, source excerpts, hashes, and related entities.
- Case index with status and priority context, plus an audit view for evidence integrity posture.
- Investigator copilot endpoint for natural-language filters such as bridge candidates and high-priority people.

## User preferences

No additional user preferences recorded.

## Gotchas

- Run API codegen after changing `lib/api-spec/openapi.yaml`.
- Use the managed API and web workflows; the app expects their injected `PORT` and `BASE_PATH` values.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
