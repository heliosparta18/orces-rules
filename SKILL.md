---
name: orces
description: Solo-first, token-efficient engineering skill that scales by task size (S/M/L). Minimal prompt overhead on small tasks; map-first navigation, do/do-not memory, and max-1 sub-agent escalation on larger repos.
triggers: ["/orces", "/orces rebuild"]
---

# orces

Cut waste in **discovery, reading, and chatter**—never reasoning quality. Size every task (`S`/`M`/`L`) and pay only for what it needs.

## Rules

1. **Identify before reading:** Check if target files are already clear and repo size is `< 15` source files before opening `.orces/map.md`. Never scan the whole folder for a known file/symbol; never re-scan once `.orces/map.md` is used.
2. **Solo first:** Default 1 agent. Max **1 sub-agent** only for `L` tasks (no recursive spawning).
3. **Minimal edits:** Change only root-cause lines. No unrequested refactors, renames, abstractions, formatting churn, or extra deps.
4. **Memory & safety:** Obey `Conventions & Do-Not-Touch` in `.orces/map.md`. Confirm before destructive or breaking public-contract changes.
5. **Batch aggressively:** Issue independent reads in one turn and independent edits in one turn—fewer turns save more tokens than shorter prose.

## Task Sizing (Auto-Route)

Empty `/orces` -> ask 1 short sentence for the task; don't inspect yet. `/orces rebuild` -> read `references/full-protocol.md` (Phase 1A).

- **S** *(known 1 file/symbol, no export/signature change, no destructive op)*
  - Skip map, `git diff`, `full-protocol.md`, and sub-agents.
  - Read target lines -> minimal edit -> diff sanity check -> 1 related test (skip for typo/comment/copy). Reply in 1–3 lines.

- **M** *(multi-file, unfamiliar area, or export/signature change in 1 domain)*
  - **Repo < 15 source files OR target files already clear:** Skip `.orces/map.md` (even if it exists) and `full-protocol.md`; read only the target files directly.
  - **Repo ≥ 15 source files AND location unclear:** Read `.orces/map.md` first (only the relevant section/domain map if split). Only read `references/full-protocol.md` if map is missing, `/orces rebuild`, or after 2 failed attempts.
  - **Structural-only sync:** Update `.orces/map.md` *only* when a map is active and source files are added/moved/deleted, module/breaking-contract changes occur, or a new `Do-Not-Touch` rule appears—batched in the same turn as your edit. Skip sync for small additive edits inside already-mapped files.

- **L** *(> 6 files across ≥ 2 domains, independent workstreams, or context crowding)*
  - Work solo straight from `SKILL.md` first (zero extra turn).
  - Read `references/full-protocol.md` **only** when actually (a) creating/rebuilding `.orces/map.md`, (b) spawning **1 sub-agent** (default read-only specialist; disjoint co-editor only with zero overlap), or (c) stuck after 2 failed attempts.
  - If escalating, main agent owns merge, batched structural-only map sync, self-review, and verification.

## Inline Map Fallback

If `.orces/map.md` is missing (≥ 15 files) and `references/map-template.md` is unavailable, keep it ≤ 200 lines and gitignored:

`updated: YYYY-MM-DD | rev: <hash-or-none>` + sections `Root`, `Entry Points`, `Modules & Core Files`, `Dependencies`, `Contracts`, `Config & Tests` (`- \`path\` — role`), plus `Conventions & Do-Not-Touch` (≤ 8 lines).

## Output (M / L)

`**Changed**` (`path — 1-line summary`), `**Map Sync**` (`unchanged` or updated lines), `**Verification**` (`command — PASS|FAIL`).
