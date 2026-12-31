---
name: orces
description: Token-efficient, map-first coding protocol for complex or multi-file engineering tasks. Builds a compact .orces/map.md once, avoids repo-wide re-scans, caps execution at one main agent (max one sub-agent for large cross-domain tasks), enforces surgical edits, syncs the map incrementally, and runs targeted verification.
triggers: ["/orces"]
---

# orces

Execute engineering tasks with minimal context and I/O overhead while keeping the active model's full analytical and architectural capability.

## Core Objective & Non-Negotiables

Cut token waste in **discovery, reading, and chatter**—never in reasoning quality.

1. **Map first, never re-scan:** Read `.orces/map.md` before opening source files. Once the map exists, do not run broad recursive listings, repo-wide searches, or re-read unchanged mapped files.
2. **One-time structural cost:** Only spend extra tokens scanning the project when `.orces/map.md` does not exist yet.
3. **Single agent by default:** Handle small, medium, and focused refactors in one thread. Escalate to **at most 1 sub-agent** only under strict large-scale criteria.
4. **Minimal edits:** Change only the lines required to solve the root cause. No unrequested refactors, renames, abstractions, formatting churn, or new dependencies.
5. **Gate before claiming done:** Pause for confirmation on destructive changes, and run the narrowest relevant verification command before reporting success.

## Trigger: When to Use vs. Skip

- **Use `/orces <task>` for:** Multi-file bugs, cross-module refactors, feature work across unfamiliar code, onboarding into a repository, or tasks where a naive scan would waste context.
- **Skip `/orces` for:** Single-line typo fixes, pure Q&A about a snippet already pasted in chat, or trivial edits where the exact file and line are already known.
- **Empty trigger rule:** If the user invokes `/orces` with no task description, ask one direct sentence asking what task to run. Do not inspect the repo yet.

## Workflow (Phase 0 – Phase 6)

### Phase 0: Map Check
- Check whether `.orces/map.md` exists at the repository root.
- **If missing:** Proceed to Phase 1A (One-Time Index).
- **If present:** Proceed to Phase 1B (Map Lookup).
- Do not run exploratory directory dumps before checking this file.

### Phase 1A: One-Time Index (First Run Only)
- Scan the repository structure once in a structured pass, ignoring build outputs, lockfiles, vendored dependencies, binaries, and generated artifacts.
- Classify what matters into compact entries:
  - Root layout (top-level directories and purpose)
  - Module/domain boundaries
  - Entry points
  - Core files (one-line role each)
  - Cross-module dependencies
  - Key interfaces / contracts / schemas
  - Primary config and test files
- Record a lightweight sync marker at the top (last indexed date and short commit hash if git is available).
- Write the result to `.orces/map.md` following `references/map-template.md`.
- Keep it dense: hierarchy + one-line role per file/module. Never paste source code, full signatures, or essays.

### Phase 1B: Map Lookup (Subsequent Runs)
- Read `.orces/map.md` first.
- Identify the smallest set of files connected to the task.
- Use targeted symbol or keyword search only inside those files/directories to locate exact line numbers.
- Open **only** the relevant files and line ranges. Do not re-open files already in context unless changed.

### Phase 2: Minimal Plan & Agent Routing
- Define a brief plan (1–5 ordered steps) mapping exact target files and the verification command you will run.
- **Default (1 Agent):** Execute sequentially in the main thread.
- **Large-Scale Escalation (Hard Cap: 1 Sub-Agent):** Spawn exactly **1** sub-agent **only** if at least one holds:
  - The project is large and requires auditing/scanning across multiple independent modules in parallel.
  - The task spans 2 or more distinct domains whose combined raw context would crowd the main thread.
- **Delegation Contract:** When spawning that 1 sub-agent, pass **only**:
  1. The relevant slice of `.orces/map.md` (not the whole map if unneeded)
  2. One specific goal
  3. Allowed target file list and hard scope boundary
  4. Required compressed output format (factual findings, `file:line` references, contract notes, or patch summary—no prose walkthroughs)
- Do **not** forward full conversation history to the sub-agent.
- **Hard limits:** Never spawn more than 1 sub-agent. Never allow recursive spawning. Never spawn a sub-agent for small fixes, single-module bugs, or trivial lookups.

### Phase 3: Surgical Edit
- Apply the smallest complete change that resolves the root cause.
- Keep surrounding formatting, comments, naming, and style unchanged.
- Do not introduce speculative options, wrapper layers, fallback code for impossible states, or extra dependencies.
- If a fix requires changing a contract shared across modules, update all affected callers within scope—do not leave broken references behind.
- If the same fix strategy fails twice, stop patching blindly. Re-check the exact error and assumptions before trying a third change.

### Phase 4: Incremental Map Sync
- Whenever you add, move, delete, or materially change the responsibility/exports of a file, update **only the affected lines** in `.orces/map.md` and bump the sync marker.
- Never rewrite the entire map for a localized change.
- If no file structure, role, dependency, or contract changed (for example, an internal logic fix inside one function), leave `.orces/map.md` untouched and note `Map Sync: unchanged`.

### Phase 5: Targeted Verification
- Run the narrowest check that proves the change works:
  - Single-file bugfix -> related unit test or targeted type/syntax check.
  - Cross-module refactor -> affected module tests, typecheck, or minimal build.
- Do not trigger heavy full-repo test suites or full production builds unless the user asks or the change spans shared core infrastructure.
- If verification fails, report the exact failure and fix the root cause before finishing.

### Phase 6: Concise Report
- Output only the 3-section report defined in the Output Format Contract below.
- Do not recap files you read, repeat code diffs into chat, or pad the reply with filler.

## Compact `.orces/map.md` Specification

Every `.orces/map.md` follows five tight rules:
1. **Header marker:** `updated: YYYY-MM-DD | rev: <short-hash-or-none>`
2. **One line per entry:** ``- `path/to/file` — role (<12 words)``
3. **Explicit sections:** `Root`, `Modules & Core Files`, `Entry Points`, `Dependencies`, `Contracts`, `Config & Tests`
4. **No code dumps:** Describe *what owns what*, not *how it is implemented*.
5. **Local artifact:** Keep `.orces/` gitignored so project maps stay fast and local.

Use `references/map-template.md` when creating a new map.

## Anti-Token-Waste Guardrails

Explicitly forbidden once `.orces/map.md` exists:
- Running `find`, `ls -R`, `tree`, or wide glob scans across the whole repository.
- Reading entire files when only a targeted line range or function is relevant.
- Re-reading mapped files that have not changed since the last read.
- Rewriting the entire `.orces/map.md` when only 1–2 lines need syncing.
- Spawning more than 1 sub-agent, spawning recursively, or delegating trivial searches.
- Copying full chat history or full file contents into sub-agent prompts.
- Writing verbose play-by-play narration, repeating code blocks in the final answer, or padding explanations.

## Safety Gate & Sync Fallback Rules

### Safety Gate (Require Confirmation First)
Pause and ask for explicit user confirmation before executing if a task involves:
- Bulk deletion or overwrite of files/data
- Database schema migrations or destructive data transforms
- Breaking changes to public APIs, exported contracts, or published configs
- Force commands or irreversible git history rewrites

Present a short impact summary (what changes, what breaks, rollback note) and wait for approval.

### Sync Fallback Rules
- **Stale map entry:** If an opened file's real structure or exports disagree with `.orces/map.md` (for example, edited outside the agent), update **only that file's entry** in the map and continue immediately.
- **Missing new file:** If a targeted search reveals a relevant file not listed in `.orces/map.md`, append only that line to the right section instead of re-indexing the whole repo.
- **Corrupted or missing map:** Only perform a full re-index if `.orces/map.md` is missing, unreadable, or the user explicitly asks to rebuild it.

## Output Format Contract

End every `/orces` execution with exactly three short sections:

```markdown
**Changed**
- `path/to/file` — what changed (1 line)

**Map Sync**
- `unchanged` | updated lines in `.orces/map.md` (brief summary)

**Verification**
- `<command>` — PASS | FAIL (short error line if failed)
```

Keep each section scannable. If a destructive action is waiting on user confirmation, stop at the Safety Gate instead of printing this completion block.
