# Example 02: Large Cross-Module Refactor (Max 1 Sub-Agent)

Scenario: `.orces/map.md` exists. A task touches two separate domains (`billing` and `notifications`) to standardize webhook signature verification and move shared payload validation out of duplicated code.

## User Prompt

```text
/orces unify webhook signature verification across billing and notifications into a shared helper and keep existing tests green
```

## Execution Trace

### Phase 0 & 1B: Map Check & Lookup
- `.orces/map.md` exists -> read map first, zero full-repo scans.
- Map identifies two independent domains:
  - `billing`: `src/billing/webhook.ts`, `src/billing/types.ts`, `tests/billing/webhook.test.ts`
  - `notifications`: `src/notifications/webhook.ts`, `src/notifications/types.ts`, `tests/notifications/webhook.test.ts`
  - Shared utility folder: `src/shared/`

### Phase 2: Minimal Plan & Agent Routing
- **Escalation condition met:** Task spans 2 distinct domains (`billing` and `notifications`) with separate test/contract files.
- **Agent count:** 1 main agent + **1 sub-agent** (hard cap reached; no recursive spawning).
- **Delegation Contract sent to sub-agent:**

```text
Goal: Audit webhook signature verification in `notifications` only.
Map slice:
- `src/notifications/webhook.ts` — provider webhook ingress handler
- `src/notifications/types.ts` — webhook event payload types
- `tests/notifications/webhook.test.ts` — webhook signature tests
Target files: only the 3 files above.
Hard boundary: do not edit files, do not inspect other modules.
Output format (compressed):
1. `file:line` of signature check logic
2. Required header/secret inputs
3. Return/error behavior on invalid signature
4. Differences from standard HMAC-SHA256 hex check
```

- **Compressed sub-agent return:**
  - `src/notifications/webhook.ts:18-34` — verifies `x-hook-sig` using `crypto.timingSafeEqual` over raw body + `NOTIFY_WEBHOOK_SECRET`.
  - Invalid/missing header returns `401` JSON `{ error: "invalid signature" }`.
  - Only difference from billing: header name (`x-hook-sig` vs `x-billing-sig`) and env secret key.

### Phase 3: Surgical Edit (Main Agent)
- Created `src/shared/verify-webhook.ts` with one minimal helper accepting `{ rawBody, signature, secret }`.
- Updated `src/billing/webhook.ts` and `src/notifications/webhook.ts` to call the shared helper, preserving their existing header names and error responses.
- No unrelated refactors, no new dependencies.

### Phase 4: Incremental Map Sync
- Added 1 new file entry and 2 short dependency lines to `.orces/map.md` (only affected lines touched):
  - Added under `Modules & Core Files > shared`: ``- `src/shared/verify-webhook.ts` — shared HMAC webhook signature verifier``
  - Added under `Dependencies`: ``- `billing` -> `shared` — webhook signature check`` and ``- `notifications` -> `shared` — webhook signature check``
  - Bumped `updated:` header marker.

### Phase 5: Targeted Verification
- Ran only affected tests and typecheck:
  - `npm test -- tests/billing/webhook.test.ts tests/notifications/webhook.test.ts`
  - `npm run typecheck`

### Phase 6: Concise Report

```markdown
**Changed**
- `src/shared/verify-webhook.ts` — added shared HMAC-SHA256 timing-safe webhook verifier
- `src/billing/webhook.ts` — replaced inline verification with shared helper
- `src/notifications/webhook.ts` — replaced inline verification with shared helper

**Map Sync**
- Updated `.orces/map.md` (+1 file line under `shared`, +2 lines under `Dependencies`, bumped `updated:`)

**Verification**
- `npm test -- tests/billing/webhook.test.ts tests/notifications/webhook.test.ts` — PASS
- `npm run typecheck` — PASS
```
