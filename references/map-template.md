# `.orces/map.md` Template

Copy this structure when creating `.orces/map.md` during a first-time index. Keep every line compact: path + one-line role. No code snippets, no prose paragraphs.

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
```

## Update Rules

- **New file:** Add 1 line under the matching section and bump `updated:`.
- **Moved/renamed file:** Replace only the old path line.
- **Deleted file:** Remove only that path line (and any dependency line pointing to it).
- **Internal logic edit (same role/exports):** Do not edit `.orces/map.md`.
