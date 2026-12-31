# Example 01: Targeted Bugfix (Existing Map)

Scenario: `.orces/map.md` already exists in the repository. A user reports that expired refresh tokens return HTTP `500` instead of `401`.

## User Prompt

```text
/orces fix expired refresh tokens returning 500 instead of 401
```

## Execution Trace

### Phase 0: Map Check
- `.orces/map.md` exists -> skip full indexing.

### Phase 1B: Map Lookup
- Read `.orces/map.md` (compact, ~30 lines).
- From `Modules & Core Files > auth`:
  - `src/auth/service.ts` — login, logout, token refresh logic
  - `src/auth/types.ts` — `SessionPayload`, `AuthUser`, `TokenPair`
  - `tests/auth/service.test.ts` — auth service unit tests
- Zero repo-wide scans (`find`, `ls -R`, or broad globs are skipped).

### Phase 2: Minimal Plan & Routing
- **Agent count:** 1 (single-module bugfix; sub-agent forbidden).
- **Plan:**
  1. Locate `refreshSession` in `src/auth/service.ts`.
  2. Read only that function's line range.
  3. Handle expired token error by throwing `UnauthorizedError` (401) instead of letting it bubble as unhandled.
  4. Add one unit test case for expired token refresh in `tests/auth/service.test.ts`.
  5. Run only `tests/auth/service.test.ts`.

### Phase 3: Surgical Edit
- Patched the catch branch in `src/auth/service.ts` (lines 64–73) to map `TokenExpiredError` to HTTP `401`.
- Added one test in `tests/auth/service.test.ts`.
- Left unrelated auth methods, comments, and formatting untouched.

### Phase 4: Incremental Map Sync
- No files were added, removed, moved, or changed roles/exports.
- `.orces/map.md` stays untouched.

### Phase 5: Targeted Verification
- Ran: `npm test -- tests/auth/service.test.ts` (did not run the full test suite or production build).
- Result: PASS (6/6 tests).

### Phase 6: Concise Report

```markdown
**Changed**
- `src/auth/service.ts` — catch `TokenExpiredError` in `refreshSession` and return `UnauthorizedError` (401)
- `tests/auth/service.test.ts` — added expired refresh token test expecting 401

**Map Sync**
- `unchanged` (no file roles, paths, or contracts modified)

**Verification**
- `npm test -- tests/auth/service.test.ts` — PASS (6/6)
```
