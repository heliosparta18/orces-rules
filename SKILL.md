---
name: orces
description: Solo-first, token-efficient engineering skill scaling by task size (S/M/L). Combines sharp root-cause reasoning, assumption surfacing, reuse-first simplicity, batched I/O, optional map-first navigation, and max-1 sub-agent escalation.
triggers: ["/orces", "/orces rebuild"]
---

# orces

Cut waste in **reads, turns, and chatter**—never reasoning depth.

## Engineering Principles

1. **Think & verify assumptions first:** State key assumptions explicitly. If two approaches differ materially or intent is unclear, ask 1–2 sharp questions instead of guessing. Turn vague asks into concrete done checks before editing.
2. **Identify before reading:** Skip `.orces/map.md` when repo `< 15` source files or target files are already clear. Never re-scan mapped areas.
3. **Reuse before writing:** Check in order: (a) existing repo helper/pattern, (b) native platform API, (c) installed dependency, (d) minimum new code. Never add a dependency for a few lines.
4. **Fix the root owner:** Patch shared core/repo functions once instead of wrapping callers. Keep error handling and validation intact when moving/merging code.
5. **Match scope, lean craft:** On edits, touch only root-cause lines and remove only orphans your change creates (note unrelated dead code without deleting it). On new files, match the ask—bare-minimal for "simple/prototype", light polish for "clean/ready-to-use", full depth only when asked—with no filler comments, redundant CSS, or unrequested features/persistence.
6. **Batch aggressively:** Issue independent reads in one turn and independent edits in one turn.
7. **Solo first:** Default 1 agent; max **1 sub-agent** only for `L` (no recursive spawning). Confirm destructive or breaking public-contract changes first.
8. **Never cut essentials:** Keep trust-boundary validation, data-loss guards, security, and accessibility. For new non-trivial logic (branches, loops, parsers, money, auth/security), run a small test or assert check. Mark deliberate tradeoffs with a 1-line comment stating limit and when to upgrade.

## Sizing (Auto-Route)

Empty `/orces` -> ask 1 short sentence; do not inspect. `/orces rebuild` -> read `references/full-protocol.md` (Phase 1A).

- **S** *(known 1 file/symbol, no export/signature change, non-destructive)*: Skip map & `full-protocol.md`; read target lines -> minimal edit -> diff sanity check -> 1 related test (skip for typo/copy/comment). Reply in 1–2 lines + any real risk/skipped check.
- **M** *(multi-file, unfamiliar area, or export/signature change in 1 domain)*: If `< 15` source files or targets are clear, work solo directly. Otherwise read only the relevant `.orces/map.md` section (read `full-protocol.md` only if map is missing, `/orces rebuild`, or stuck after 2 failed attempts). Sync map *only* for structural changes (add/move/delete source, breaking contract, or new `Do-Not-Touch`), batched with your edit.
- **L** *(> 6 files across ≥ 2 domains or context crowding)*: Work solo straight from `SKILL.md`. Read `references/full-protocol.md` *only* when (a) creating/rebuilding `.orces/map.md`, (b) spawning **1 sub-agent** (default read-only; disjoint edit only with zero overlap), or (c) stuck after 2 failed attempts. Main agent owns merge, self-review, and verification.

## Fallback & Output

- **Inline map (missing template, ≥ 15 files):** `updated: YYYY-MM-DD | rev: <hash>` + sections `Root`, `Entry Points`, `Modules & Core Files`, `Dependencies`, `Contracts`, `Config & Tests`, `Conventions & Do-Not-Touch` (≤ 8 lines; never silently drop rules). Keep `.orces/` gitignored.
- **Output (M/L):** 1-line bullets under `**Changed**` and `**Verification**` (`cmd — PASS|FAIL`). Include `**Map Sync**` *only* when a map was read or modified. Close with 1 short line noting anything skipped/unverified and any real risk.
