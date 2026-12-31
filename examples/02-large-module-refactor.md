# Example 02: Large Cross-Module Refactor (Max 1 Sub-Agent)

Scenario: `.orces/map.md` exists. A task touches two separate domains (`billing` and `notifications`) to unify webhook signature verification and move shared validation out of duplicated code.

## User Prompt

```text
/orces unify webhook signature verification across billing and notifications into a shared helper and keep existing tests green
```

## Execution Trace

### [Lead] Phase 0 & 1B: Map Check, Stale Check & Lookup
- `.orces/map.md` exists -> read map first, zero full-repo scans.
- Ran `git diff --name-only a1b2c3d HEAD` -> clean (no stale entries).
- Map identifies two independent domains:
  - `billing`: `src/billing/webhook.ts`, `src/billing/types.ts`, `tests/billing/webhook.test.ts`
  - `notifications`: `src/notifications/webhook.ts`, `src/notifications/types.ts`, `tests/notifications/webhook.test.ts`
  - Shared utility folder: `src/shared/`

### [Lead] Phase 2: Minimal Plan & Objective Escalation
- **Escalation trigger met:** Audit spans **> 6 files** across **2 distinct domains** (`billing` and `notifications`) whose paths are completely independent.
- **Agent count:** 1 main agent + **1 read-only sub-agent** (hard cap reached; no recursive spawning).
- **Delegation Contract sent to sub-agent:**

```text
Role: Read-only specialist (audit only, no edits)
Goal: Audit webhook signature verification in `notifications`.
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

### [Auditor] Phase 3: Main-Thread Audit (`billing`)
- Main agent audits `src/billing/webhook.ts` directly in parallel/sequence with the same tight range read.

### [Implementer] Phase 4: Surgical Edit (Main Agent)
- Main agent owns all edits:
  - Created `src/shared/verify-webhook.ts` with one minimal helper accepting `{ rawBody, signature, secret }`.
  - Updated `src/billing/webhook.ts` and `src/notifications/webhook.ts` to call the shared helper, preserving each module's existing header name and error response.
- No unrelated refactors, no new dependencies.

### [Reviewer] Phase 5: Self-Review & Incremental Map Sync
- Diff check: both error status codes (`401`) and timing-safe comparisons preserved; zero unintended contract changes.
- Updated only affected lines in `.orces/map.md`:
  - Added under `Modules & Core Files > shared`: ``- `src/shared/verify-webhook.ts` — shared HMAC webhook signature verifier``
  - Added under `Dependencies`: ``- `billing` -> `shared` — webhook signature check`` and ``- `notifications` -> `shared` — webhook signature check``
  - Bumped `updated:` / `rev:` header marker.

### [QA] Phase 6: Risk-Scaled Verification & Report
- Because this touches a shared security helper across 2 modules, run both module test suites + typecheck:
  - `npm test -- tests/billing/webhook.test.ts tests/notifications/webhook.test.ts` -> PASS
  - `npm run typecheck` -> PASS

```markdown
**Changed**
- `src/shared/verify-webhook.ts` — added shared HMAC-SHA256 timing-safe webhook verifier
- `src/billing/webhook.ts` — replaced inline verification with shared helper
- `src/notifications/webhook.ts` — replaced inline verification with shared helper

**Map Sync**
- Updated `.orces/map.md` (+1 file line under `shared`, +2 lines under `Dependencies`, bumped `updated:`/`rev:`)

**Verification**
- `npm test -- tests/billing/webhook.test.ts tests/notifications/webhook.test.ts` — PASS
- `npm run typecheck` — PASS
```
