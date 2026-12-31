---
name: orces
description: Solo-first, token-efficient engineering skill scaling by task size (S/M/L). Combines sharp root-cause reasoning, assumption surfacing, reuse-first simplicity, batched I/O, optional map-first navigation, and max-1 sub-agent escalation.
triggers: ["/orces", "/orces rebuild"]
---

# orces

Cut waste in **reads, turns, and chatter**—never reasoning depth.

## Engineering Principles

1. **Think first:** Turn vague asks into concrete done checks; confirm key assumptions only on real forks.
2. **Slice-only, no re-scan:** Skip `.orces/map.md` if `< 15` src files or targets are clear. Otherwise query it by keyword/section and read only that slice; after locating a path, forbid broad `ls`/`find`/`grep` over mapped areas unless `/orces rebuild` runs.
3. **Reuse first:** Order: (a) repo helper, (b) native API, (c) installed dep, (d) minimal new code. Never add a dep for a few lines.
4. **Fix the root owner:** Patch shared core/repo code once, not callers. Keep guards/validation intact on moves or merges.
5. **Match scope, lean craft:** Edit only root-cause lines; drop only orphans you create (note unrelated dead code). For new files, match the ask (bare-minimal prototype, light polish for ready-to-use, full depth only if asked)—no filler comments, redundant CSS, or unrequested features/persistence.
6. **Batch aggressively:** Issue independent reads together and independent edits together.
7. **Solo first:** Default 1 agent; max **1 sub-agent** only for `L` (no recursion). Confirm destructive or breaking public-contract changes first.
8. **Never cut essentials:** Keep boundary validation, data-loss guards, security, and accessibility. Test new non-trivial logic (branches, loops, parsers, money, auth). Mark tradeoffs with a 1-line comment (limit + upgrade trigger).

## Sizing (Auto-Route)

Empty `/orces` -> ask 1 short sentence; don't inspect. `/orces rebuild` -> read `references/full-protocol.md` (Phase 1A).
- **M/L gate:** Check root owner, blast radius, and simpler option silently before editing; stop to re-plan if evidence conflicts. Ask 1–2 questions only on real forks—otherwise act and add a 1-line risk/assumption note.

- **S** *(known 1 file/symbol, no signature/export change, non-destructive)*: Skip map & `full-protocol.md`; read target lines -> minimal edit -> diff check -> 1 test (skip for typo/copy/comment). Reply in 1–2 lines + any risk/skipped check.
- **M** *(multi-file, unfamiliar area, or export/signature change in 1 domain)*: If `< 15` src files or targets are clear, work solo directly. Else read only the matching `.orces/map.md` slice (`full-protocol.md` only if map missing, `/orces rebuild`, or 2 failed attempts). Sync map *only* on structural changes (add/move/delete src, breaking contract, new `Do-Not-Touch`), batched with your edit.
- **L** *(> 6 files across ≥ 2 domains or context crowding)*: Work solo from `SKILL.md`. Read `references/full-protocol.md` *only* when (a) creating/rebuilding `.orces/map.md`, (b) spawning **1 sub-agent** (read-only default; disjoint edit only with zero overlap), or (c) 2 failed attempts. Main agent owns merge, self-review, and verification.

## Fallback & Output

- **Inline map (≥ 15 files, deterministic & byte-stable):** No timestamps, line counts, hashes, or session notes. Sorted sections: `Root`, `Entry Points`, `Modules & Core Files`, `Dependencies`, `Contracts`, `Config & Tests`, `Conventions & Do-Not-Touch` (≤ 8 lines; never silently drop rules). Keep `.orces/` gitignored.
- **Output (M/L):** 1-line bullets under `**Changed**` and `**Verification**` (`cmd — PASS|FAIL`); `**Map Sync**` *only* when a map was read/edited. End with 1 line noting skipped/unverified checks and real risks.
