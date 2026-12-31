# orces-rules

A solo-first, token-efficient engineering skill for AI coding agents. Triggered via **`/orces`**.

`orces` uses **progressive disclosure** and **automatic task sizing (`S` / `M` / `L`)** so it stays cheap on small edits *and* powerful on large repos. It keeps `SKILL.md` ultra-lean for fast everyday fixes, and loads `references/full-protocol.md` only when a task needs map-first navigation, hat switching (`Lead -> Auditor -> Implementer -> Reviewer -> QA`), persistent do/do-not memory (`.orces/map.md`), or **max 1 sub-agent** escalation.

## The Problem

AI coding sessions routinely burn tokens and drift off-scope for three reasons:
1. **Repeated re-scanning:** Agents run wide directory listings and re-read unchanged files on every prompt.
2. **Over-engineering:** Simple fixes trigger unrequested refactors, extra abstractions, and formatting churn.
3. **Sub-agent sprawl:** Spawning multiple agents for small or overlapping tasks multiplies context cost and slows execution.

`orces` removes those failure modes while keeping 100% of your chosen model's reasoning strength.

## How It Works

```text
/orces <task>   (or: /orces rebuild)
   │
   ▼
Task Sizing in lean SKILL.md
   ├── S (Small)  ──► Skip map & full protocol ──► Edit target lines ──► Quick check ──► 1–3 line reply
   ├── M (Medium) ──► Load .orces/map.md + full-protocol.md ──► Solo hats (Lead→Auditor→Implementer→Reviewer→QA)
   └── L (Large)  ──► Same as M + max 1 Sub-Agent (objective load triggers; main agent owns final merge & verify)
```

## Key Features

- **Progressive Disclosure (`S` / `M` / `L`):** Keeps `SKILL.md` tiny so small tasks pay minimal prompt overhead; loads `references/full-protocol.md` only for medium/large tasks.
- **Persistent Do / Do-Not Memory:** Stores durable local rules, required test flags, and files/contracts that must not be broken inside `.orces/map.md` (`Conventions & Do-Not-Touch`, ≤ 8 lines).
- **One-Time Structural Index (~200-line cap):** Captures root layout, domains, entry points, dependencies, contracts, tests, and local rules in `.orces/map.md`. Monorepos split into `.orces/map-<domain>.md`.
- **Map-First + Lightweight Stale Check:** Uses `git diff --name-only <rev> HEAD` to spot externally changed files without re-scanning the repo.
- **Explicit Refresh (`/orces rebuild`):** Rebuild `.orces/map.md` cleanly after major merges or branch switches.
- **Solo-First Orchestra (Max 1 Sub-Agent):** One agent wears the full team's hats sequentially. Escalates to at most 1 sub-agent only under objective load triggers (e.g., > 6 files across ≥ 2 distinct domains, genuinely independent workstreams, or context crowding).
- **Default Read-Only Sub-Agent:** Specialists return compressed `file:line` findings by default; disjoint edits are allowed only with zero file overlap. The main agent always owns integration, self-review, map sync, and verification.
- **Anti-Loop 3-Way Pivot:** After 2 failed attempts, stops patching blindly and classifies the blocker: implementation bug, wrong assumption/stale map, or ambiguous requirement (asks 1 sharp question).
- **Self-Review + Risk-Scaled Verification:** Checks the diff for edge cases and contract drift before running the narrowest check matching the change's risk.

## Installation

Clone this repository once, then copy `SKILL.md` and `references/` into your tool's skill directory.

```bash
git clone https://github.com/heliosparta18/orces-rules.git
```

### Antigravity IDE
- **macOS / Linux:** `~/.gemini/config/skills/orces/`
- **Windows (PowerShell):** `$env:USERPROFILE\.gemini\config\skills\orces\`

```bash
mkdir -p ~/.gemini/config/skills/orces
cp -r orces-rules/SKILL.md orces-rules/references ~/.gemini/config/skills/orces/
```

### Claude Code
- **Personal (all projects):** `~/.claude/skills/orces/`
- **Project-local:** `.claude/skills/orces/`

```bash
mkdir -p ~/.claude/skills/orces
cp -r orces-rules/SKILL.md orces-rules/references ~/.claude/skills/orces/
```

### OpenCode
- **Global:** `~/.config/opencode/skills/orces/`
- **Project-local:** `.opencode/skills/orces/`

```bash
mkdir -p ~/.config/opencode/skills/orces
cp -r orces-rules/SKILL.md orces-rules/references ~/.config/opencode/skills/orces/
```

### Cursor
Copy `SKILL.md` as a project rule and keep `references/` nearby so `M`/`L` tasks can load the full protocol:

```bash
mkdir -p .cursor/rules
cp orces-rules/SKILL.md .cursor/rules/orces.mdc
cp -r orces-rules/references .cursor/rules/references
```

*(Single-file copy of `SKILL.md` alone still covers `S` tasks, core guardrails, and the inline map fallback.)*

> Tip: Add `.orces/` to your project's `.gitignore` so local maps stay out of version control (a ready-to-use `.gitignore` is included in this repo).

## Usage

```text
/orces fix expired refresh tokens returning 500 instead of 401
/orces refactor billing webhook verification into a shared helper
/orces audit auth and orders modules for missing tenant checks
/orces rebuild
```

### When to Use `/orces` vs. Honest Limits

| Situation | Use `/orces`? | Why |
|-----------|---------------|-----|
| Multi-file bug or unfamiliar repo | Yes | Map lookup avoids repeated repo scans |
| Cross-module refactor | Yes | Enforces minimal scope, self-review, sync, and targeted checks |
| Large cross-domain audit (≥ 2 domains) | Yes | Allows max 1 sub-agent with compressed handoff |
| Major branch switch or pull | `/orces rebuild` | Refreshes `.orces/map.md` cleanly |
| Tiny repo (< 5 files) | No | Indexing overhead can cost more than reading files directly |
| Single-line typo or known 1-file edit | Optional (Fast Path) | Handled directly with near-zero ceremony; direct prompt still saves skill prompt overhead |

## Compatibility

`orces` is pure markdown and fully standalone—no extra skills, CLIs, MCP servers, or plugins are required. It pairs cleanly with other minimalist coding guidelines if you already use them.

## Examples

- [`examples/01-targeted-bugfix.md`](examples/01-targeted-bugfix.md) — Solo bugfix using an existing `.orces/map.md` (zero re-scans).
- [`examples/02-large-module-refactor.md`](examples/02-large-module-refactor.md) — Cross-module refactor using the max-1 read-only sub-agent escalation contract.

## License

[MIT](LICENSE)
