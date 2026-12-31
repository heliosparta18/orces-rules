# orces-rules

![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)
![Format: Markdown](https://img.shields.io/badge/format-pure%20markdown-lightgrey.svg)
![Trigger: /orces](https://img.shields.io/badge/trigger-%2Forces-black.svg)
![Prompt Size: 33 lines](https://img.shields.io/badge/SKILL.md-33%20lines%20%C2%B7%20~803%20tok-success.svg)

A solo-first, token-efficient engineering skill for AI coding agents, triggered via **`/orces`**.

`orces` combines root-cause precision, explicit assumption checking, reuse-first simplicity, aggressive turn batching, and optional map-first navigation in a single **33-line `SKILL.md` (~803 est. tokens)** — ~48% lighter than combining two reference guideline skills (~1,533 est. tokens) and ~84 est. tokens lighter than the larger single baseline (`Baseline B`). It trims wasted **reads, turns, and chatter** without degrading your model's reasoning depth.

---

## Why `orces`?

AI coding sessions typically waste tokens and drift off-scope for three reasons:

1. **Redundant discovery & extra turns:** Re-scanning mapped folders, reading unrelated files, or splitting independent reads/edits across unnecessary round-trips.
2. **Scope drift:** Simple asks trigger unrequested abstractions, filler comments, or bloated implementations.
3. **Sub-agent sprawl:** Spawning multiple agents for routine or overlapping tasks multiplies context cost and slows execution.

`orces` eliminates those failure modes while keeping execution **solo by default** and escalating to **at most 1 sub-agent** only when real cross-domain load demands it.

---

## How It Works

```text
/orces <task>   (or: /orces rebuild)
   │
   ▼
Identify First (33-line SKILL.md)
   ├── S (Small)   ──► Skip map & full protocol ──► Edit target lines ──► Verify ──► 1–2 line reply
   ├── M (Medium)  ──► <15 src files or clear targets? Work solo directly (no map read/sync)
   │                   Otherwise read only relevant .orces/map.md section + structural-only sync
   └── L (Large)   ──► Start solo; read references/full-protocol.md ONLY to build/rebuild map,
                       escalate to max 1 sub-agent, or pivot after 2 failed attempts
```

---

## Core Engineering Principles

1. **Think & verify assumptions first** — State key assumptions explicitly, ask 1–2 sharp questions when intent or tradeoffs are ambiguous, and turn vague asks into concrete done checks.
2. **Identify before reading** — Skip `.orces/map.md` when the repo has `< 15` source files or target files are already clear. Never re-scan mapped areas.
3. **Reuse before writing** — Existing repo helper → native platform API → installed dependency → minimum new code.
4. **Fix the root owner** — Patch shared core/repo logic once instead of wrapping callers. Preserve error handling and validation when moving or merging code.
5. **Match scope, lean craft** — On edits, touch only root-cause lines and remove only orphans created by your change. On new files, match the ask: bare-minimal for prototypes, light polish for ready-to-use asks, full depth only when requested.
6. **Batch aggressively** — Issue independent reads in one turn and independent edits in one turn to eliminate extra round-trips.
7. **Solo first (max 1 sub-agent)** — Run in 1 agent by default. Escalate to at most 1 sub-agent only on large cross-domain work (read-only specialist by default; disjoint co-editor only with zero file overlap).
8. **Never cut essentials** — Preserve trust-boundary validation, data-loss guards, security, and accessibility. Test new non-trivial logic and close with a 1-line note of skipped checks or real risks.

---

## Benchmarks

In internal isolated benchmarks (synthetic Node.js backends and plain HTML/CSS/JS prototypes, identical model and starter files, compared against lightweight coding-guideline baselines):

| Metric | Result |
|---|---|
| **Prompt footprint (`SKILL.md`)** | **33 lines (~803 est. tokens)** — ~48% lighter than combining two reference guideline skills (~1,533 est. tokens), and ~84 est. tokens lighter than `Baseline B` |
| **File-read selectivity (39–52 file repos)** | Read **23%–36%** of files vs up to **85%–100%** for baselines |
| **Large multi-domain speed & context** | Up to **28s** / **6 turns** and **~27% lower context** on 52-file tasks |
| **Small backend vs combined (A + B)** | Lower context (`138.9k` vs `141.6k`), **−7.2% output tokens**, fewer tool calls (`5` vs `6`), `PASS` |
| **Correctness & tool efficiency** | **100% pass rate** across small, trapped backend, and multi-view UI runs |

Prompt footprint comparison (`chars / 4` estimation):

| Skill | Lines | Characters | Est. Tokens (`chars / 4`) |
|---|---:|---:|---:|
| Baseline A (lightweight guideline) | 67 | 2,585 | ~646 |
| **`orces` (`ac7cea9`)** | **33** | **3,212** | **~803** |
| Baseline B (workflow guideline) | 52 | 3,548 | ~887 |
| Combined (Baseline A + B) | 119 | 6,133 | ~1,533 |

Across our internal tests, **`orces` consistently outperformed both baselines on large multi-domain tasks**—reading fewer files and keeping prompt overhead lower than combining them—while matching them on small edits.

*Current results were tested on repos up to 52 files; real 200+ file production repo testing for byte-stable `.orces/map.md` and 1 sub-agent escalation is still pending field validation.*

*Exact savings vary by model, host runtime, and repository size; full on-demand docs (`references/full-protocol.md`, `references/map-template.md`) are never loaded on small or direct tasks.*

---

## Installation

Clone this repository once, then copy `SKILL.md` and `references/` into your tool's skill directory:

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
Copy `SKILL.md` as a project rule and keep `references/` nearby so on-demand map and escalation docs are available:

```bash
mkdir -p .cursor/rules
cp orces-rules/SKILL.md .cursor/rules/orces.mdc
cp -r orces-rules/references .cursor/rules/references
```

*(A single-file copy of `SKILL.md` alone still covers `S`/`M` tasks, core principles, and the inline map fallback.)*

> Tip: Add `.orces/` to your project's `.gitignore` so local project maps stay out of version control.

---

## Usage

```text
/orces fix expired refresh tokens returning 500 instead of 401
/orces refactor billing webhook verification into a shared helper
/orces audit auth and orders modules for missing tenant checks
/orces rebuild
```

| Situation | Use `/orces`? | Behavior |
|---|---|---|
| Single-line typo or known 1-file edit | Optional (`S`) | Direct edit, skips map and full protocol |
| Multi-file bug or refactor (`< 15` src files) | Yes (`M`) | Solo direct mode (skips map read/sync) |
| Large repo (`≥ 15` src files, unclear location) | Yes (`M` / `L`) | Reads only relevant `.orces/map.md` section; max 1 sub-agent if `L` |
| Major branch switch or pull | `/orces rebuild` | Re-indexes `.orces/map.md` cleanly |

---

## Repository Structure

```text
orces-rules/
├── SKILL.md                         # Lean 33-line core protocol & S/M/L router
├── references/
│   ├── full-protocol.md             # On-demand Phase 0–6 & max-1 sub-agent contract
│   └── map-template.md              # Compact .orces/map.md template & Do-Not-Touch rules
├── examples/
│   ├── 01-targeted-bugfix.md        # Single-agent bugfix flow
│   └── 02-large-module-refactor.md  # Cross-module refactor with max-1 sub-agent
├── README.md
├── LICENSE                          # MIT
└── .gitignore
```

## Compatibility

`orces` is pure markdown and fully standalone—no extra skills, CLIs, MCP servers, or plugins are required.

## License

[MIT](LICENSE)
