# Threat Model

## Project Overview

An early-stage Node.js / TypeScript web application built on a pnpm monorepo. The stack includes Express 5 (API server), React (frontend), PostgreSQL + Drizzle ORM (database), and Zod for validation. Only a single public health-check endpoint (`GET /api/healthz`) exists; the database schema is empty. The application is not yet deployed.

## Assets

- **Application secrets** — `DATABASE_URL` and `PORT` loaded from environment variables. No other credentials present in source.
- **Future user data** — no user model or session handling exists yet; this will be the primary asset class once features are built.

## Trust Boundaries

- **Browser → Express API** — all client requests cross this boundary. Currently only a public health endpoint exists; no authentication layer is in place.
- **Express → PostgreSQL** — the database connection string is pulled from the environment; Drizzle ORM parameterizes queries by default, reducing SQL injection risk.
- **Public / Authenticated boundary** — not yet implemented; all current routes are public.

## Scan Anchors

- Production entry point: `artifacts/api-server/src/app.ts` (Express app) and `artifacts/api-server/src/routes/` (route handlers)
- CORS configuration: `artifacts/api-server/src/app.ts` line `app.use(cors())` — no origin restriction
- Database layer: `lib/db/src/index.ts`
- No authentication middleware exists anywhere in the codebase
- `artifacts/html-project/` and `artifacts/mockup-sandbox/` are frontend/design artifacts; not server-side production code

## Threat Categories

### Spoofing

No authentication is implemented. This is currently acceptable because no protected resources exist, but any future endpoint handling user data must include server-side authentication before this gap becomes a vulnerability.

### Information Disclosure

CORS is configured with `app.use(cors())` and no options, which defaults to reflecting every `Origin` header. If the API gains authenticated endpoints backed by cookie-based sessions, this becomes a CSRF/CORS-based data-exfiltration risk. Future sensitive endpoints must restrict `Access-Control-Allow-Origin` to known origins and set `credentials: true` only for trusted domains.

### Elevation of Privilege

No role or privilege model exists yet. When added, all role checks must be enforced server-side; the current frontend-only structure offers no server-side controls to bypass.

### Denial of Service

No rate limiting is applied to any route. The health endpoint is low-risk, but this gap must be addressed before public-facing, compute-intensive, or authenticated endpoints are added.
