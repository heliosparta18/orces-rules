# `.orces/map.md` Template

Copy this structure when creating `.orces/map.md` during a first-time index (or `/orces rebuild`). Keep every line compact: path + one-line role. No code snippets, no prose paragraphs.

**Size cap:** Aim for **~200 lines max**. For large monorepos that exceed ~200 lines, keep `.orces/map.md` as a thin root index listing each domain and link to per-domain maps (`.orces/map-<domain>.md`).

## Empty Template

```markdown
# Project Map
updated: YYYY-MM-DD | rev: <short-git-hash-or-none>

## Root
- `src/` — application source code
- `tests/` — automated test suites
- `config/` — runtime and build configuration

## Entry Points
- `path/to/entry` — main entry point / CLI / server bootstrap

## Modules & Core Files
### <module-or-domain-name>
- `path/to/file` — primary responsibility (under 12 words)
- `path/to/helper` — secondary responsibility

## Dependencies
- `<module-a>` -> `<module-b>` — reason / shared interface

## Contracts
- `path/to/types-or-schema` — key exported types, routes, events, or DB schema

## Config & Tests
- `path/to/config` — build/lint/runtime config
- `path/to/test` — test runner or primary test entry

## Conventions & Do-Not-Touch
- Keep max 5–8 lines of durable local rules (what to follow, required test flags, and files/contracts that must not be changed)
```

## Compact Filled Example

```markdown
# Project Map
updated: 2026-04-12 | rev: a1b2c3d

## Root
- `src/` — HTTP API and domain services
- `tests/` — unit and integration tests
- `migrations/` — SQL schema migrations

## Entry Points
- `src/server.ts` — initializes Fastify app and binds HTTP port
- `src/worker.ts` — starts background email queue consumer

## Modules & Core Files
### auth
- `src/auth/service.ts` — login, logout, token refresh logic
- `src/auth/middleware.ts` — bearer token verification guard
- `src/auth/repo.ts` — user credential and session queries

### billing
- `src/billing/service.ts` — subscription state and invoice triggers
- `src/billing/webhook.ts` — provider webhook handler with signature check

## Dependencies
- `billing` -> `auth` — resolves authenticated tenant ID
- `worker` -> `billing` — sends invoice receipt notifications

## Contracts
- `src/auth/types.ts` — `SessionPayload`, `AuthUser`, `TokenPair`
- `src/billing/types.ts` — `PlanTier`, `WebhookEvent`, `InvoiceSummary`
- `migrations/001_init.sql` — `users`, `sessions`, `subscriptions` tables

## Config & Tests
- `package.json` — scripts (`dev`, `build`, `test`, `typecheck`)
- `tsconfig.json` — strict TS compiler settings
- `tests/auth/service.test.ts` — auth service unit tests
- `tests/billing/webhook.test.ts` — webhook signature and idempotency tests

## Conventions & Do-Not-Touch
- SQL queries stay in `*.repo.ts` using parameterized statements (no ORM)
- Do not change `migrations/001_init.sql` (append a new migration instead)
- Run webhook tests with `--test-timeout=10000`
```

## Update Rules

- **New file:** Add 1 line under the matching section and bump `updated:` / `rev:`.
- **Moved/renamed file:** Replace only the old path line.
- **Deleted file:** Remove only that path line (and any dependency line pointing to it).
- **New durable rule / do-not-touch:** Append 1 line under `Conventions & Do-Not-Touch` (keep ≤ 8 lines). Never drop an existing rule silently when full—merge duplicates or ask the user.
- **Internal logic edit (same role/exports):** Do not edit `.orces/map.md`.
