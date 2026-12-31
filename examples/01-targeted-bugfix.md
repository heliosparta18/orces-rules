# Example 01: Targeted Bugfix (Existing Map, Solo)

Scenario: `.orces/map.md` already exists in the repository. A user reports that expired refresh tokens return HTTP `500` instead of `401`.

## User Prompt

```text
/orces fix expired refresh tokens returning 500 instead of 401
```

## Execution Trace

### [Lead] Phase 0 & 1B: Map Check, Stale Check & Lookup
- `.orces/map.md` exists -> skip full indexing.
- Ran `git diff --name-only a1b2c3d HEAD` -> clean (no stale entries).
- From `Modules & Core Files > auth`:
  - `src/auth/service.ts` — login, logout, token refresh logic
  - `src/auth/types.ts` — `SessionPayload`, `AuthUser`, `TokenPair`
  - `tests/auth/service.test.ts` — auth service unit tests
- Zero repo-wide scans (`find`, `ls -R`, or broad globs are skipped).

### [Lead] Phase 2: Minimal Plan & Routing
- **Agent count:** 1 (single-module bugfix; no escalation trigger met).
- **Plan:**
  1. Locate `refreshSession` in `src/auth/service.ts`.
  2. Handle expired token error by throwing `UnauthorizedError` (401).
  3. Add one expired-token unit test in `tests/auth/service.test.ts`.
  4. Self-review diff and run only `tests/auth/service.test.ts`.

### [Auditor] Phase 3: Root-Cause Check
- Opened only `refreshSession` (lines 55–78) in `src/auth/service.ts`.
- Confirmed `TokenExpiredError` falls through uncaught to the generic 500 handler.

### [Implementer] Phase 4: Surgical Edit
- Patched the catch branch in `src/auth/service.ts` (lines 64–73) to map `TokenExpiredError` to HTTP `401`.
- Added one test in `tests/auth/service.test.ts`.
- Left unrelated auth methods, comments, and formatting untouched.

### [Reviewer] Phase 5: Self-Review & Incremental Map Sync
- Diff check: no contract drift, other errors still propagate properly, no out-of-scope edits.
- No files added/removed/moved and no role/export change -> `.orces/map.md` stays untouched.

### [QA] Phase 6: Risk-Scaled Verification & Report
- Ran: `npm test -- tests/auth/service.test.ts` -> PASS (6/6).

```markdown
**Changed**
- `src/auth/service.ts` — catch `TokenExpiredError` in `refreshSession` and return `UnauthorizedError` (401)
- `tests/auth/service.test.ts` — added expired refresh token test expecting 401

**Map Sync**
- `unchanged` (no file roles, paths, or contracts modified)

**Verification**
- `npm test -- tests/auth/service.test.ts` — PASS (6/6)
```
