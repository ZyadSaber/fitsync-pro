# Copilot instructions for FitSync Pro

## Project stack

- Bun-based monorepo: Express server, Vite React 19 dashboard SPA, and Vite React 19 marketing SSR app.
- Dashboard: `react-router`, `react-i18next`, TanStack Query, custom JWT auth.
- Marketing: Vite SSR with `react-router`; use native React 19 `<title>` and `<meta>` elements.
- Server: Express TypeScript under `server/`, raw PostgreSQL through `pg`, Zod request validation, and JWT auth.
- Package manager: Bun. Use `bun.lock`; do not switch to npm or Yarn.

## Commands

Run commands from the repository root.

```bash
bun install
bun run dev                 # Express + dashboard (ports 3000 and 5173)
bun run dev:server          # Express and marketing SSR only
bun run dev:dashboard       # Dashboard Vite dev server only
bun run build               # Dashboard + marketing client/SSR + server
bun run build:dashboard
bun run build:marketing
bun run build:server
bun run typecheck:server
bun run lint
bun run db:migrate
bun run db:seed
bun run start               # Run the production bundle
```

Lint one file or directory with `bunx eslint path/to/file.tsx` or `bunx eslint path/to/directory`.
There is currently no configured unit/integration test runner or test script, so do not assume `bun test`, Vitest, Jest, or Playwright commands exist.

The Express server reads root `.env` and `.env.local`; in development, `.env.local` takes precedence over `.env` and inherited shell variables. Production uses injected environment variables. `DATABASE_URL` is required. Server-only variables include `PGSSL`, `JWT_SECRET`, `REFRESH_TOKEN_SECRET`, `ACCESS_TOKEN_TTL`, and `REFRESH_TOKEN_TTL`; browser variables must use `VITE_` prefixes.

## Architecture

### Runtime layout

- `server/src/index.ts` creates the Express app, mounts `/api/*` routers, then attaches the marketing SSR app and dashboard static app.
- `server/src/routes/` contains Express routers; `server/src/db/repositories/` contains raw-SQL operations.
- `apps/dashboard/` is the authenticated SPA. It is mounted at `/application` and uses `BrowserRouter basename="/application"`.
- `apps/marketing/` owns public-site SSR routes. Express serves it outside `/application`.
- Root directories such as `components/`, `types/`, `validations/`, `constants/`, `hooks/`, `lib/`, `i18n/`, and `styles/` are live shared code. Import them through `@/*`.
- `@dashboard/*` maps to `apps/dashboard/src/*`.

### API flow

1. Add or reuse endpoint paths in `constants/apiRoutes.ts`. It is the shared source of truth for mounts and route patterns.
2. Add a Zod schema in `validations/` and infer form types from it.
3. Add a repository in `server/src/db/repositories/` for PostgreSQL operations.
4. Add or extend a router in `server/src/routes/`, validate bodies with `parseBody`, and return success through `ok(res, data, status)`.
5. Register the router in `server/src/index.ts`.
6. Call it from dashboard code through `apps/dashboard/src/lib/api.ts` and `API` from `constants/apiRoutes.ts`.

Server success bodies use `{ data: ... }`; failures use `{ error: ... }` through `server/src/lib/apiResult.ts`.

### Database and auth

- `server/src/db/SQL/full_schema.sql` is the consolidated schema source. Migrations and seed scripts live below `server/src/db/SQL/`.
- Use `query()`/`queryOne()` and `$1`, `$2`, ... placeholders. Never concatenate values into SQL.
- Use `withTransaction()` for multi-step writes that must commit or roll back together.
- Reuse existing PostgreSQL views such as `gym_list`, `online_coach_list`, `subscription_plan_stats`, and `platform_subscription_details` for read-heavy slices.
- A nullable `gym_id` separates gym-module records from online-coaching records. Preserve this distinction in domain queries.
- The access token is held in memory by the dashboard API client and the refresh token uses an httpOnly cookie. `api.ts` refreshes once after a 401.
- The auth middleware implementation currently has temporary no-op role/auth guards in `server/src/auth/middleware.ts`. Do not describe requests as protected solely by their existing middleware calls, and do not add bypasses or duplicate ad hoc authorization.

### Dashboard state and routing

- The SPA entry is `apps/dashboard/src/main.tsx`; routes are declared in `apps/dashboard/src/App.tsx`.
- `DashboardShell` maps a route section to a role and owns the sidebar/outlet layout.
- Use TanStack Query for dashboard reads. The shared `queryClient` singleton in `apps/dashboard/src/lib/queryClient.ts` is used for invalidating queries after mutations.
- Prefer existing mutation modules beside management pages, such as `*_mutations.ts`, and invalidate the relevant query key after a successful mutation.
- The dashboard remains `/application`-based. React Router navigation applies the basename automatically; only full-page `window.location` redirects need the explicit `/application` prefix.

## Key conventions

- Import navigation primitives from `@/i18n/navigation`, not `next/navigation`. React Router v7 imports use `react-router` (including `StaticRouter` where SSR needs it), not `react-router-dom/server`.
- Next-era imports remain only through compatibility shims: `next/link`, `next/cache`, and `next/headers` are aliased by `apps/dashboard/vite.config.ts`. Edit or use the existing shim rather than reintroducing Next runtime APIs.
- The locale is stored in `localStorage` and the `fs_locale` cookie, not in the URL. The default is Arabic. Use `react-i18next` and `i18n/changeLanguage(...)`; update `<html>` through the existing i18n setup.
- Sidebar labels are `Bilingual` values from `constants/navigation.ts`; use `[en, ar]` or `pick(value, isRtl)`. Component copy belongs in `i18n/messages/{ar,en}.json`.
- Reuse shared UI and CSS conventions: Tailwind v4 tokens in `styles/globals.css`, `fs-*` utilities, and `components/ui/Icon.tsx` instead of adding duplicate icon implementations.
- Preserve the two product contexts: gym-owned entities use `gym_id`; online-coach entities use `gym_id = null`.
- Add REST endpoints in the repository/router/validation/page pattern demonstrated by the management gyms slice in `apps/dashboard/src/pages/management/gyms/`, `server/src/routes/gyms.ts`, `server/src/routes/gyms_mutations.ts`, and `server/src/db/repositories/gyms.ts`.
