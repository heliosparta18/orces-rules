# orces Full Protocol (On-Demand Only)

Read **only** when actually (a) creating or rebuilding `.orces/map.md` (repo ≥ 15 source files and unclear target location), (b) spawning **1 sub-agent**, or (c) stuck after 2 failed attempts. Otherwise execute solo straight from `SKILL.md`.

## Solo-First Engineering Flow (Phase 0 – Phase 6)

Switch hats internally in order—avoid verbose phase narration.

### [Lead] Phase 0: Map Check
- On `/orces rebuild`, jump straight to Phase 1A.
- Otherwise check `.orces/map.md` at the repo root: missing -> Phase 1A; present -> Phase 1B.

### [Lead] Phase 1A: One-Time Index
- Scan repository structure once, excluding build outputs, lockfiles, vendored dependencies, binaries, and generated files.
- Categorize in sorted alphabetical order: `Root`, `Entry Points`, `Modules & Core Files`, `Dependencies`, `Contracts`, `Config & Tests`, and `Conventions & Do-Not-Touch` (max 5–8 lines: durable rules, required test flags, and what must not be changed).
- **Cache stability:** Omit volatile fields (timestamps, line counts, commit hashes, session notes) so the map stays byte-stable for prompt caching.
- **Size cap (~200 lines):** One line per file/module, no code dumps. For large monorepos exceeding ~200 lines, keep `.orces/map.md` as a thin index and split details into `.orces/map-<domain>.md`.
- Follow `references/map-template.md` when creating a new map.

### [Lead] Phase 1B: Map Lookup (Slice-Only)
- Skip reading `.orces/map.md` if the repo has `< 15` source files or exact target files are already clear.
- Otherwise query `.orces/map.md` by keyword/section and read **only the matching slice** (plus only the relevant `.orces/map-<domain>.md` if split)—never load the whole file unnecessarily.
- Always respect every line under `Conventions & Do-Not-Touch`.
- After locating a path via the map, forbid broad `ls`/`find`/`grep` scans over already-mapped areas unless `/orces rebuild` runs. Use targeted symbol/keyword search only inside those matched files to locate line numbers.

### [Lead] Phase 2: Plan, Ambiguity Check & Routing
- Form a tight 1–5 step plan naming target files and the verification command.
- **Ambiguity rule:** If 2+ materially different technical approaches exist and cannot be inferred safely from code, stop and ask 1–2 sharp questions instead of guessing.
- **M (Solo):** Execute sequentially in the main thread.
- **L (Max 1 Sub-Agent):** Spawn exactly **1** sub-agent only if at least one objective trigger holds:
  - Investigation requires reading **> 6 files** across **≥ 2 distinct domains**, risking loss of focus in the main thread.
  - Two audits/workstreams are **genuinely independent** (zero shared files, zero ordering dependency).
  - Context from a second domain would crowd out implementation quality in the main thread.
- **Sub-Agent Role:**
  - Default: **read-only specialist** (audit, symbol tracing, contract extraction).
  - Optional: **disjoint co-editor** only when target files have zero overlap and contracts are locked by the main agent. Main agent always owns integration, map sync, self-review, and final verification.
- **Delegation Contract:** Pass **only** (1) relevant map slice + relevant `Do-Not-Touch` rules, (2) one goal, (3) exact file scope + hard boundary, and (4) compressed output format (`file:line`, facts, contracts, or patch summary). Never forward full chat history.
- **Hard limits:** Never spawn > 1 sub-agent, never allow recursive spawning, never delegate trivial lookups or single-module fixes.

### [Auditor] Phase 3: Root-Cause Check
- Open **only** the relevant files and line ranges.
- Trace the true cause, affected contracts, and callers before editing.

### [Implementer] Phase 4: Surgical Edit & Safety Gate
- **Safety Gate:** Pause and show impact + rollback note before bulk deletes/overwrites, DB schema migrations, breaking public API/contract changes, or force/irreversible git actions. Wait for explicit confirmation.
- Apply the minimal complete fix. Keep unrelated formatting, comments, and names intact. Update all impacted callers within scope if a shared contract changes.
- **Anti-Loop Pivot (after 2 failed attempts):** Stop patching blindly and classify why:
  - Implementation bug -> fix the exact error.
  - Wrong assumption / stale map -> return to Phase 3 and update the stale map entry.
  - Ambiguous requirement or architectural tradeoff -> ask the user 1 sharp question.

### [Reviewer] Phase 5: Self-Review & Incremental Map Sync
- **Self-review (1 fast pass):** Check the diff against the task goal—verify edge cases, null/error paths, contract drift, `Do-Not-Touch` compliance, and zero out-of-scope edits.
- **Structural-only map sync:** Update **only the affected lines** in sorted alphabetical order in `.orces/map.md` (no volatile metadata), **batched in the same turn as your edit**, only when source files are added/moved/deleted, module boundaries or breaking public contracts change, or you learn a durable `Do-Not-Touch` rule. Skip sync for small additive edits inside already-mapped files or standalone test additions. Never rewrite the whole map.

### [QA] Phase 6: Risk-Scaled Verification
- Single-file internal fix -> targeted unit test or syntax/type check.
- Cross-module / shared helper change -> affected module tests + typecheck or minimal build.
- High-risk areas (auth, billing, migrations, public API) -> all affected tests + extra contract check.
- Skip heavy full-repo suites unless requested or shared core infrastructure changed.

## Anti-Token-Waste Guardrails

Forbidden once `.orces/map.md` exists:
- Repo-wide `find`, `ls -R`, `tree`, `grep`, or wide glob scans over already-mapped areas (unless `/orces rebuild` runs).
- Loading the entire `.orces/map.md` when a keyword/section slice is enough.
- Reading whole files when only one function or line range is relevant.
- Re-reading unchanged mapped files already in context.
- Rewriting the entire map for localized edits.
- Spawning > 1 sub-agent, recursive spawning, or delegating trivial searches.
- Dumping full chat history or full source files into sub-agent prompts.
- Verbose play-by-play narration or repeating full diffs in the final reply.
