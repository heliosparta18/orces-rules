---
name: orces
description: Solo-first, token-efficient engineering skill that scales automatically to task size (S/M/L). Keeps prompt overhead minimal for small direct edits while unlocking map-first navigation, persistent do/do-not memory, hat switching, and max-1 sub-agent escalation for medium and large tasks.
triggers: ["/orces", "/orces rebuild"]
---

# orces

Cut waste in **discovery, reading, and chatter**—never in reasoning quality. Size every task first (`S` / `M` / `L`) and pay only for what it needs.

## Non-Negotiables

1. **No blind repo scans:** Never scan the whole folder for a known file/symbol, and never re-scan once `.orces/map.md` exists.
2. **Solo first:** Run in 1 agent by default. Max **1 sub-agent** only for `L` tasks (no recursive spawning).
3. **Minimal edits:** Touch only root-cause lines. No unrequested refactors, renames, abstractions, formatting churn, or extra dependencies.
4. **Respect memory & gates:** Always obey `Conventions & Do-Not-Touch` in `.orces/map.md`. Pause and confirm before destructive or breaking public-contract changes.

## Task Sizing (Auto-Route)

If `/orces` is sent with no task, ask one short sentence for the task—do not inspect the repo. If `/orces rebuild`, jump to `references/full-protocol.md` (Phase 1A).

- **S — Small** *(exact file/symbol known, 1 file, no export/signature change, no shared contract or destructive op)*
  - Skip map creation, `git diff`, `references/full-protocol.md`, planning, and sub-agents.
  - Read only the target line range -> minimal edit -> quick diff check -> 1 related test (skip tests for pure typo/comment/copy).
  - Leave `.orces/map.md` untouched unless path/role changed. Reply in 1–3 lines (`Changed` + `Verification`).

- **M — Medium** *(multi-file, unfamiliar area, or shared contract within 1 domain)*
  - Read `.orces/map.md` first (create it once if missing using `references/map-template.md`, or inline minimal shape below).
  - Read `references/full-protocol.md` first, then run in **solo mode** (1 agent switching hats: `Lead -> Auditor -> Implementer -> Reviewer -> QA`).

- **L — Large** *(> 6 files across ≥ 2 distinct domains, independent workstreams, or context crowding)*
  - Read `.orces/map.md` and `references/full-protocol.md` first.
  - May escalate to **max 1 sub-agent** (default read-only specialist; disjoint co-editor only with zero file overlap). Main agent owns integration, map sync, self-review, and verification.

## Map Memory Fallback (Inline)

If `.orces/map.md` is missing and `references/map-template.md` is unavailable, create it compactly (~200 lines max, keep `.orces/` gitignored):

```markdown
# Project Map
updated: YYYY-MM-DD | rev: <short-hash-or-none>
## Root / ## Entry Points / ## Modules & Core Files / ## Dependencies / ## Contracts / ## Config & Tests
- `path/to/file` — role (<12 words)
## Conventions & Do-Not-Touch (<=8 lines)
- what to follow, required test flags, and files/rules that must not be broken
```

## Output Contract (M / L)

```markdown
**Changed**
- `path/to/file` — what changed (1 line)

**Map Sync**
- `unchanged` | updated lines in `.orces/map.md`

**Verification**
- `<command>` — PASS | FAIL (short error if failed)
```
