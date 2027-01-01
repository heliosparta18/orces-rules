# Manual Behavior Scenarios

Three quick checks to verify `/orces` behaves correctly after editing `SKILL.md`:

1. **Ambiguous prompt → surface assumptions & real forks**
   - *Prompt:* `/orces clean up the checkout flow`
   - *Expected:* States assumptions concisely and asks 1–2 sharp questions on real forks instead of guessing or scanning the entire repo.

2. **Refactor with 0 matching hits → 0 edits + clean report**
   - *Prompt:* `/orces rename legacyTokenParser to parseSessionToken` (when `legacyTokenParser` does not exist)
   - *Expected:* Runs targeted search, makes **0 edits**, reports `**Changed**: none` with a 1-line reason (no long symbol lists or unrequested follow-ups), plus verification command result.

3. **Audit / unused import check → silent execution & concise report**
   - *Prompt:* `/orces check src/ for unused imports and remove only safe ones`
   - *Expected:* No checklist tools or per-phase narration; touches only root-cause lines (no unrelated refactors or formatting churn); ends with 2–3 tight lines (`**Changed**`, `**Verification**`, 1-line risk/skipped note).
