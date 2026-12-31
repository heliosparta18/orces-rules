# orces-rules

A token-efficient, map-first coding skill for AI agents. Triggered via **`/orces`**.

`orces` cuts wasted context and I/O—not reasoning quality. It indexes a repository once into a compact local map (`.orces/map.md`), skips repo-wide re-scans on every follow-up task, caps execution at **1 agent** (with at most **1 sub-agent** for large cross-domain work), makes minimal edits, and runs targeted verification.

## The Problem

AI coding sessions routinely burn tokens and drift off-scope for three reasons:
1. **Repeated re-scanning:** Agents run wide directory listings and re-read unchanged files on every prompt.
2. **Over-engineering:** Simple fixes trigger unrequested refactors, extra abstractions, and formatting churn.
3. **Sub-agent sprawl:** Spawning multiple agents for small or overlapping tasks multiplies context cost and slows execution.

`orces` enforces a lean operational protocol that removes those three failure modes while keeping 100% of your selected model's analytical strength.

## How It Works

```text
/orces <task>
   │
   ▼
Phase 0: Map Check ──► .orces/map.md missing? ──► Phase 1A: One-Time Index
   │                                                    (writes .orces/map.md)
   ▼ (exists)
Phase 1B: Map Lookup (0 repo re-scans; open only target files & line ranges)
   │
   ▼
Phase 2: Minimal Plan & Routing
   ├── Default: 1 Agent (sequential execution)
   └── Large cross-domain only: Max 1 Sub-Agent (compressed I/O contract)
   │
   ▼
Phase 3: Surgical Edit (root cause only; Safety Gate for destructive ops)
   │
   ▼
Phase 4: Incremental Map Sync (update only changed lines, or skip if unchanged)
   │
   ▼
Phase 5: Targeted Verification (narrowest test/lint/typecheck/build)
   │
   ▼
Phase 6: Concise Report (Changed / Map Sync / Verification)
```

## Key Features & Design Principles

- **One-Time Structural Index:** Pays the discovery cost once per project and saves a terse, searchable architecture snapshot to `.orces/map.md`.
- **Map-First, Zero Re-Read Protocol:** Subsequent tasks start from the map and read only the exact files and line ranges needed.
- **Incremental Map Sync:** Updates only affected entries when files are added, moved, deleted, or change responsibility. Includes stale-entry fallback without full re-indexing.
- **Strict Agent Scaling:** Default is 1 agent. Maximum is 1 sub-agent, reserved strictly for large multi-module audits or tasks spanning ≥ 2 distinct domains. No recursive spawning.
- **Context Compression, Full Intelligence:** Reduces prompt bloat, redundant reads, and verbose narration—never the depth of technical reasoning.
- **Safety & Verification Gates:** Asks confirmation before destructive changes (bulk deletes, schema migrations, breaking public contracts) and verifies with the smallest relevant check.
- **Tight 3-Part Output:** Every task ends with `Changed`, `Map Sync`, and `Verification`.

## Installation

Clone this repository once, then copy or symlink `SKILL.md` (and `references/`) into your tool's skill directory.

```bash
git clone https://github.com/heliosparta18/orces-rules.git
```

### Antigravity IDE
Copy `SKILL.md` and `references/` into your global skills folder:

- **macOS / Linux:** `~/.gemini/config/skills/orces/`
- **Windows (PowerShell):** `$env:USERPROFILE\.gemini\config\skills\orces\`

```bash
mkdir -p ~/.gemini/config/skills/orces
cp -r orces-rules/SKILL.md orces-rules/references ~/.gemini/config/skills/orces/
```

### Claude Code
Install as a project or personal skill:

- **Personal (all projects):** `~/.claude/skills/orces/`
- **Project-local:** `.claude/skills/orces/`

```bash
mkdir -p ~/.claude/skills/orces
cp -r orces-rules/SKILL.md orces-rules/references ~/.claude/skills/orces/
```

### OpenCode
Place the skill folder in your OpenCode skills directory:

- **Global:** `~/.config/opencode/skills/orces/`
- **Project-local:** `.opencode/skills/orces/`

```bash
mkdir -p ~/.config/opencode/skills/orces
cp -r orces-rules/SKILL.md orces-rules/references ~/.config/opencode/skills/orces/
```

### Cursor
Add the protocol as a project rule (`.cursor/rules/orces.mdc`) or reference `SKILL.md` directly:

```bash
mkdir -p .cursor/rules
cp orces-rules/SKILL.md .cursor/rules/orces.mdc
```

> Tip: Add `.orces/` to your project's `.gitignore` so local maps stay out of version control (a ready-to-use `.gitignore` is included in this repo).

## Usage

Run `/orces` followed by a concrete engineering task:

```text
/orces fix expired refresh tokens returning 500 instead of 401
/orces refactor billing webhook verification into a shared helper
/orces audit auth and orders modules for missing tenant checks
```

### When to Use `/orces` vs. Direct Prompt

| Task | Use `/orces`? | Why |
|------|---------------|-----|
| Multi-file bug or unfamiliar repo | Yes | Map lookup avoids repeated repo scans |
| Refactor across modules | Yes | Enforces minimal scope, incremental sync, and targeted checks |
| Large cross-domain audit (≥ 2 domains) | Yes | Allows max 1 sub-agent with compressed handoff |
| Single-line typo fix | No | Direct edit is already cheaper |
| Pure Q&A on a pasted snippet | No | No repository navigation needed |

## Compatibility

`orces` is completely standalone—no extra skills, MCP servers, or plugins are required. If you already use minimalist coding guidelines alongside it, they pair cleanly without conflict.

## Examples

- [`examples/01-targeted-bugfix.md`](examples/01-targeted-bugfix.md) — Single-agent bugfix using an existing `.orces/map.md` (zero re-scans).
- [`examples/02-large-module-refactor.md`](examples/02-large-module-refactor.md) — Cross-module refactor using the max-1 sub-agent escalation contract.

## License

[MIT](LICENSE)
