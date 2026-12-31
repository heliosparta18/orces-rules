# orces-rules

A solo-first, token-efficient engineering skill for AI coding agents. Triggered via **`/orces`**.

`orces` combines sharp root-cause engineering, assumption surfacing, reuse-first simplicity, aggressive batching, and optional map-first navigation in one compact **33-line `SKILL.md`** (~960 est. tokens). It cuts wasted **reads, turns, and chatter** without lowering your model's analytical depth.

## The Problem

AI coding sessions routinely burn tokens and drift off-scope for three reasons:
1. **Repeated re-scanning & extra turns:** Agents read irrelevant files or split independent reads/edits across unnecessary round-trips.
2. **Over-engineering:** Simple asks trigger unrequested abstractions, extra features, or bloated styling.
3. **Sub-agent sprawl:** Spawning multiple agents for small or overlapping tasks multiplies context cost and slows execution.

## How It Works

```text
/orces <task>   (or: /orces rebuild)
   │
   ▼
Identify First (lean 33-line SKILL.md)
   ├── S (Small)   ──► Skip map & full protocol ──► Edit target lines ──► Verify ──► 1–2 line reply
   ├── M (Medium)  ──► <15 src files or clear targets? Work solo directly (no map read/sync)
   │                   Otherwise read only relevant .orces/map.md section + structural-only sync
   └── L (Large)   ──► Start solo; load references/full-protocol.md ONLY to build/rebuild map,
                       escalate to max 1 sub-agent, or pivot after 2 failed attempts
```

## Key Principles

- **Think & verify assumptions first:** Surface key assumptions explicitly, ask 1–2 sharp questions when intent/tradeoffs are ambiguous, and turn vague asks into concrete done checks.
- **Identify before reading:** Skip `.orces/map.md` when the repo has `< 15` source files or target files are already clear. Never re-scan mapped areas.
- **Reuse before writing:** Existing repo helper → native platform API → installed dependency → minimum new code.
- **Fix the root owner:** Patch shared core/repo functions once instead of wrapping callers.
- **Match the ask:** Bare-minimal for simple prototypes, light polish for clean/ready-to-use asks, full depth only when asked.
- **Batch aggressively:** Issue independent reads in one turn and independent edits in one turn to eliminate extra round-trips.
- **Solo first (max 1 sub-agent):** Default 1 agent; escalate to at most 1 sub-agent only on `L` tasks (read-only specialist by default, disjoint co-editor only with zero overlap).
- **Never cut essentials:** Keep trust-boundary validation, data-loss guards, security, and accessibility. Test new non-trivial logic and close with a 1-line note of skipped checks or real risks.
- **Structural-only map sync:** When a map is active, update only affected lines on added/moved/deleted source files, breaking contract changes, or new `Do-Not-Touch` rules—batched in the same turn as your edit.

## Observed Behavior (Synthetic Benchmarks)

Measured across isolated runs on synthetic Node.js backends and plain HTML/CSS/JS prototypes:

| Scale | Repo Size | Task | `orces` Result |
|-------|-----------|------|----------------|
| **S** | 2 files | Boundary bugfix | Direct Fast Path (no map created), `PASS` |
| **M** | 8 files | Promo/tax bug + edge cases | Fastest (`21s`), lowest context, clamped both fixed & percent promos, `PASS` |
| **M (backend traps)** | 10+ files | Batch settlement (idempotency, atomicity) | Fastest (`23s`), only **3 files read**, `8` tool calls, `10/10 PASS` |
| **XL** | 39 files, 6 domains | 12 cross-domain bugs | Lowest context, **14 / 39 files read (36%)**, `0` extra sub-agents, `12/12 PASS` |
| **XL-2** | 52 files, 6 domains | 10 new checks + regression | Fastest (`28s`), **12 / 52 files read (23%)**, `22/22 PASS` |
| **XL-5** | 3 files (greenfield) | Restaurant order UI prototype | `5` turns, `6` tool calls, explicit assumptions & risk note, `PASS` |

*Exact token totals vary by model, host runtime, and prompt caching; the consistent win on larger repos comes from skipping unrelated files and batching independent reads/edits.*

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
Copy `SKILL.md` as a project rule and keep `references/` nearby so on-demand map/escalation docs are available:

```bash
mkdir -p .cursor/rules
cp orces-rules/SKILL.md .cursor/rules/orces.mdc
cp -r orces-rules/references .cursor/rules/references
```

*(Single-file copy of `SKILL.md` alone still covers `S`/`M` tasks, core principles, and the inline map fallback.)*

> Tip: Add `.orces/` to your project's `.gitignore` so local maps stay out of version control.

## Usage

```text
/orces fix expired refresh tokens returning 500 instead of 401
/orces refactor billing webhook verification into a shared helper
/orces audit auth and orders modules for missing tenant checks
/orces rebuild
```

### When to Use `/orces` vs. Direct Prompt

| Situation | Use `/orces`? | Behavior |
|-----------|---------------|----------|
| Single-line typo or known 1-file edit | Optional (`S`) | Direct edit, skips map and full protocol |
| Multi-file bug or refactor (`< 15` src files) | Yes (`M`) | Solo direct mode (skips map read/sync) |
| Large repo (`≥ 15` src files, unclear location) | Yes (`M` / `L`) | Reads only relevant `.orces/map.md` section; max 1 sub-agent if `L` |
| Major branch switch or pull | `/orces rebuild` | Refreshes `.orces/map.md` cleanly |

## Compatibility

`orces` is pure markdown and fully standalone—no extra skills, CLIs, MCP servers, or plugins are required.

## Examples

- [`examples/01-targeted-bugfix.md`](examples/01-targeted-bugfix.md) — Solo bugfix using an existing `.orces/map.md`.
- [`examples/02-large-module-refactor.md`](examples/02-large-module-refactor.md) — Cross-module refactor using the max-1 read-only sub-agent escalation contract.

## License

[MIT](LICENSE)
