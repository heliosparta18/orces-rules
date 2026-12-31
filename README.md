# orces-rules

![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)
![Format: Markdown](https://img.shields.io/badge/format-pure%20markdown-lightgrey.svg)
![Trigger: /orces](https://img.shields.io/badge/trigger-%2Forces-black.svg)
![Prompt Size: 33 lines](https://img.shields.io/badge/SKILL.md-33%20lines%20%C2%B7%20~961%20tok-success.svg)

A solo-first, token-efficient engineering skill for AI coding agents, triggered via **`/orces`**.

`orces` combines root-cause precision, explicit assumption checking, reuse-first simplicity, aggressive turn batching, and optional map-first navigation in a single **33-line `SKILL.md`**. It trims wasted **reads, turns, and chatter** without degrading your model's reasoning depth.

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

### Methodology & Fairness

- Every task ran in **fresh, isolated sub-agent contexts** on the **same model** and **identical starter files / test suites**.
- No target bug file names were leaked in discovery prompts (`M-1`, `L-1`, `L-2`, `XL`, `XL-2`).
- Timings, turn counts, and token totals (`input + cache_read` and `output`) were extracted directly from runtime session logs.
- Comparisons below measure **`orces`** against two lightweight standalone coding guideline baselines (**Baseline A**: behavioral/minimalism guidelines, **Baseline B**: concise-code guidelines) and their combined use (**A + B**).

> **Note on absolute token numbers:** `total_ctx` (`input + cache_read`) includes the host runtime's fixed system prompt and tool definitions resent on every LLM turn. Relative deltas across identical runs are the meaningful comparison.

### 1. Prompt Overhead (per session)

| Skill Setup | Lines | Words | Est. Tokens (`chars / 4`) |
|---|---:|---:|---:|
| **Baseline A** | 67 | 371 | ~646 |
| **Baseline B** | 52 | 592 | ~887 |
| **Combined (A + B)** | 119 | 963 | ~1,533 |
| **`orces` v2.7** *(unified + routing + map rules)* | **33** | 540 | **~961** *(37% lighter than A + B)* |

*`references/full-protocol.md` (~1,379 est. tokens) and `references/map-template.md` (~853 est. tokens) are loaded strictly on demand and never paid on `S` or direct `M` tasks.*

### 2. Backend & Multi-Domain Engineering Benchmarks

| Task | Scope | Metric | Baseline A | Baseline B | **`orces`** |
|---|---|---|---:|---:|---:|
| **`S`** | 2 files, 1 boundary bug | Dur / Turns / Out tok | **16s** / 6 / 1,779 | 19s / 6 / 1,635 | 18s / 6 / **1,565** |
| **`M-1`** | 8 files, hidden promo/tax bug | Dur / Turns / Total ctx | 26s / 7 / 192.6k | 27s / 7 / 192.3k | **21s / 6 / 175.0k** |
| **`M-9B`** | 10+ files, batch settlement traps (10 tests) | Dur / Files read / Total ctx | 26s / 5 / 183.8k | 25s / 6 / **176.1k** | **23s / 3** / 177.2k |
| **`XL`** | **39 files, 6 domains, 12 bugs** | Files read / Total ctx | 33/39 / 233.7k | 39/39 / 230.1k | **14/39 (36%) / 222.0k** |
| **`XL-2`** | **52 files, 6 domains, 22 checks** | Dur / Turns / Files read / Total ctx | 30s / 6 / 12/52 / **179.5k** | 44s / 8 / 21/52 / 252.1k | **28s / 6 / 12/52** / 182.5k |

*All runs achieved **100% `PASS`** without modifying any test files.*

### 3. Greenfield Frontend UI Benchmarks

| Task | Deliverable | Metric | Baseline A | Baseline B | **`orces`** |
|---|---|---|---:|---:|---:|
| **`XL-4`** | Laundry prototype (HTML/CSS/JS) | Dur / Turns / Out tok / Lines | 24s / 5 / 4,981 / **410L** | **21s** / 5 / **4,890** / 427L | 32s / 5 / 6,347 / 506L |
| **`XL-5`** | Resto Order & Table prototype | Dur / Turns / Out tok / Lines | **23s** / 5 / **4,565** / **399L** | 27s / 5 / 4,862 / 401L | 26s / 5 / 6,019 / 566L |

**Head-to-Head: Multi-View Campus Web Portal** *(Dashboard, KRS with 24-SKS cap & conflict detection, Student CRUD, Weekly Schedule, Announcements, `localStorage`, safe DOM rendering)*

| Metric | Combined (A + B, 2 skills) | **`orces` v2.7 (1 skill)** |
|---|---:|---:|
| **LLM turns** | 5 | 5 |
| **Tool calls** | 7 | **5** *(−29%)* |
| **Duration** | **53s** | 66s |
| **Total ctx (`in + cache`)** | **167.7k** | 183.5k |
| **`app.js` logic lines** | **641L** | 665L |
| **HTML / CSS lines** | 36H / 478C *(JS-rendered)* | 261H / 911C *(semantic + ARIA + skip link)* |
| **`node --check app.js`** | `PASS` | `PASS` |

### Key Takeaways & Honest Limitations

- **Where `orces` wins most clearly:** On larger multi-domain repositories (`XL` and `XL-2`), `orces` reads far fewer files (`14/39` vs `33–39/39`), stays fastest (`21s` on `M-1`, `23s` on `M-9B`, `28s` on `XL-2`), and uses the lowest total context on `XL` (`222.0k` vs `230.1k–233.7k`).
- **Root-cause discipline:** On `XL`, `orces` used native `structuredClone` instead of JSON round-trip cloning; on `L-2`, it patched `inventory.set()` at the root owner instead of wrapping a caller; on `XL-2`, it used native `Object.hasOwn`.
- **Honest tradeoff on greenfield UI:** Because `orces` emphasizes semantic HTML, validation, empty states, and accessibility, it produces slightly more HTML/CSS (~1.2k–1.5k extra output tokens) on brand-new UIs than ultra-terse baselines unless bare-minimal output is explicitly requested.
- **Not yet tested in the wild:** All benchmarks above used synthetic repositories up to 52 files. On projects this size the model stayed solo (`0` sub-agents), so the max-1 sub-agent delegation path in `references/full-protocol.md` has not yet been stress-tested on a 200–1,000+ file production repository.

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
