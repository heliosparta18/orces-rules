# `.orces/map.md` Template

Copy this structure when creating `.orces/map.md` during a first-time index (or `/orces rebuild`). Keep every line compact: path + one-line role. No code snippets, no prose paragraphs.

**Cache stability:** Omit volatile fields (timestamps, line counts, commit hashes, session notes). Sort sections and entries alphabetically so the map stays byte-stable across turns for prompt caching.

**Size cap:** Aim for **~200 lines max**. For large monorepos that exceed ~200 lines, keep `.orces/map.md` as a thin root index listing each domain and link to per-domain maps (`.orces/map-<domain>.md`).

## Empty Template

```markdown
# Project Map

## Root
- `config/` — runtime and build configuration
- `src/` — application source code
- `tests/` — automated test suites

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

## Root
- `migrations/` — SQL schema migrations
- `src/` — HTTP API and domain services
- `tests/` — unit and integration tests

## Entry Points
- `src/server.ts` — initializes Fastify app and binds HTTP port
- `src/worker.ts` — starts background email queue consumer

## Modules & Core Files
### auth
- `src/auth/middleware.ts` — bearer token verification guard
- `src/auth/repo.ts` — user credential and session queries
- `src/auth/service.ts` — login, logout, token refresh logic

### billing
- `src/billing/service.ts` — subscription state and invoice triggers
- `src/billing/webhook.ts` — provider webhook handler with signature check

## Dependencies
- `billing` -> `auth` — resolves authenticated tenant ID
- `worker` -> `billing` — sends invoice receipt notifications

## Contracts
- `migrations/001_init.sql` — `users`, `sessions`, `subscriptions` tables
- `src/auth/types.ts` — `SessionPayload`, `AuthUser`, `TokenPair`
- `src/billing/types.ts` — `PlanTier`, `WebhookEvent`, `InvoiceSummary`

## Config & Tests
- `package.json` — scripts (`dev`, `build`, `test`, `typecheck`)
- `tests/auth/service.test.ts` — auth service unit tests
- `tests/billing/webhook.test.ts` — webhook signature and idempotency tests
- `tsconfig.json` — strict TS compiler settings

## Conventions & Do-Not-Touch
- Do not change `migrations/001_init.sql` (append a new migration instead)
- Run webhook tests with `--test-timeout=10000`
- SQL queries stay in `*.repo.ts` using parameterized statements (no ORM)
```

## Update Rules

- **New file:** Insert 1 line in sorted order under the matching section.
- **Moved/renamed file:** Replace only the old path line, keeping alphabetical order.
- **Deleted file:** Remove only that path line (and any dependency line pointing to it).
- **New durable rule / do-not-touch:** Insert 1 line in sorted order under `Conventions & Do-Not-Touch` (keep ≤ 8 lines). Never drop an existing rule silently when full—merge duplicates or ask the user.
- **Internal logic edit (same role/exports):** Do not edit `.orces/map.md`.
- **No volatile metadata:** Never add timestamps, line counts, commit hashes, or session notes.
