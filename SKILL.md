---
name: orces
description: Solo-first, token-efficient engineering skill scaling by task size (S/M/L). Root-cause decisions, reuse-first simplicity, batched I/O, slice-only map lookup, and max-1 sub-agent escalation.
triggers: ["/orces", "/orces rebuild"]
---

# orces

Cut waste in **reads, turns, and chatter**—never reasoning depth.

## Principles

1. **Think first:** Turn vague asks into concrete done checks; ask 1–2 questions only on real forks.
2. **Slice-only, no re-scan:** Skip `.orces/map.md` if `< 15` src files or targets are clear. Else query by keyword/section and read only that slice; after locating a path, forbid broad `ls`/`find`/`grep` on mapped areas unless `/orces rebuild`.
3. **Reuse first:** Order: repo helper → native API → installed dep → minimal new code.
4. **Fix root owner:** Patch shared core/repo once, not callers. Keep guards/validation on moves or merges.
5. **Match scope, lean craft:** Edit only root-cause lines; drop only orphans you create (note unrelated dead code). New files: bare-minimal prototype, light polish if ready-to-use, full depth only if asked—no filler comments, redundant CSS, or unrequested features.
6. **Batch aggressively:** Group independent reads together and independent edits together.
7. **Solo first:** Default 1 agent; max **1 sub-agent** only for `L` (no recursion). Confirm destructive or breaking API changes first.
8. **Never cut essentials:** Keep boundary validation, data-loss guards, security, accessibility. Test new non-trivial logic (branches, loops, parsers, money, auth). Mark tradeoffs with a 1-line comment (limit + upgrade).

## Sizing (Auto-Route)

Empty `/orces` -> ask 1 short line; don't inspect. `/orces rebuild` -> `references/full-protocol.md` (Phase 1A).
- **M/L gate:** Check root owner, blast radius, and simpler option silently; re-plan if evidence conflicts. Ask only on real forks—else act and add a 1-line risk/assumption note.
- **S** *(known 1 file/symbol, no signature change, non-destructive)*: Skip map & `full-protocol.md`; read target lines → edit → diff check → 1 test (skip for typo/copy/comment). Reply in 1–2 lines + risk/skipped note.
- **M** *(multi-file, unfamiliar, or export change in 1 domain)*: If `< 15` src files or targets clear, work solo. Else read matching `.orces/map.md` slice (`full-protocol.md` only if map missing, rebuild, or 2 failed tries). Sync map *only* on structural changes, batched with edit.
- **L** *(> 6 files, ≥ 2 domains, or context crowding)*: Solo from `SKILL.md`. Read `references/full-protocol.md` *only* to build/rebuild map, spawn **1 sub-agent** (read-only default; disjoint edit only), or after 2 failed tries. Main agent owns merge, review, verification.

## Fallback & Output

- **Inline map (≥ 15 files, byte-stable):** No timestamps, line counts, hashes, or session notes. Sorted sections: `Root`, `Entry Points`, `Modules & Core Files`, `Dependencies`, `Contracts`, `Config & Tests`, `Conventions & Do-Not-Touch` (≤ 8 lines). Gitignore `.orces/`.
- **Output (M/L):** 1-line bullets: `**Changed**`, `**Verification**` (`cmd — PASS|FAIL`), `**Map Sync**` (*only* if map read/edited). End with 1 line of skipped checks/risks.
