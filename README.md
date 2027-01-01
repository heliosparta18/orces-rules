<div align="center">
  <img src="./assets/logo.png" width="120" alt="orces logo" />
  <h1>orces</h1>
  <p><strong>Solo-first, token-efficient engineering skill for AI coding agents — triggered via <code>/orces</code>.</strong></p>
  <p>
    <a href="https://github.com/heliosparta18/orces-rules/actions/workflows/check.yml"><img src="https://github.com/heliosparta18/orces-rules/actions/workflows/check.yml/badge.svg" alt="CI Check" /></a>
    <img src="https://img.shields.io/badge/license-MIT-0d0d0d.svg" alt="MIT License" />
    <img src="https://img.shields.io/badge/format-pure%20markdown-2b2b2b.svg" alt="Pure Markdown" />
    <img src="https://img.shields.io/badge/trigger-%2Forces-0d0d0d.svg" alt="Trigger /orces" />
    <img src="https://img.shields.io/badge/SKILL.md-33%20lines%20%C2%B7%20~995%20tok-1f1f1d.svg" alt="33 lines ~995 tok" />
  </p>
</div>

<p align="center">
  <img src="./assets/before-after.svg" alt="Workflow contrast: without vs with /orces" width="100%" />
</p>

Most agent sessions don't fail from weak reasoning—they burn budget on repeated scans, split turns, widened diffs, and progress chatter. **`orces`** directs the whole workflow in **one 33-line `SKILL.md` (~995 est. tokens)**: disciplined like a small engineering team, executed solo by default, and quiet until verification passes.

---

## How It Works

<p align="center">
  <img src="./assets/routing-flow.svg" alt="orces S/M/L routing flow" width="100%" />
</p>

- **`S` / Fast-path:** Clear 1–2 file task in 1 domain — skip planning and maps, edit directly, verify, report in 1–2 lines.
- **`M`:** Under 15 source files or clear targets → work solo directly. Otherwise read only the matching `.orces/map.md` slice and sync only structural changes.
- **`L`:** Start solo from `SKILL.md`. Load `references/full-protocol.md` only to build/rebuild `.orces/map.md`, escalate to **at most 1 sub-agent**, or pivot after 2 failed attempts.

---

## Core Rules

1. **Think first** — Turn vague asks into concrete done checks; `state assumptions`; ask 1–2 questions only on real forks.
2. **Slice-only, no re-scan** — Skip `.orces/map.md` when `< 15` src files or targets are clear; never guess unverified paths; forbid broad `ls`/`find`/`grep` on mapped areas unless `/orces rebuild`.
3. **Reuse first** — `delete > add`; repo helper → native API → installed dep → minimal new code; `no speculative abstractions`. Extract 1 local helper when repeating the same block 3+ times.
4. **Fix root owner** — Patch shared core/repo code once, not callers. Keep guards and validation intact on moves or merges.
5. **Brief fidelity, lean craft** — Trim I/O, repeated context, and chatter—never pick the easiest default blindly. Match exact brief constraints/feel; `no unrelated refactors or formatting churn`.
6. **Batch aggressively** — Group independent reads in one turn and independent edits in one turn.
7. **Solo first** — Default 1 agent; max **1 sub-agent** only for `L` (no recursion). Confirm destructive or breaking API changes first.
8. **Never cut essentials** — Keep boundary validation, data-loss guards, security, and accessibility. Test new non-trivial logic, `fix failures before reporting done`, and mark tradeoffs with `` `shortcut:` <limit, upgrade> ``.

Before editing on `M`/`L`, check root owner, `callers/config/exports`, and the simpler option silently. Work silently with **no status narration, no filler, and max 1 line per section** in the final report (`**Changed**`, `**Verification**`, optional `**Map Sync**`, plus 1 risk/skipped line).

---

## What It Looks Like

```text
> /orces fix expired refresh tokens returning 500 instead of 401
```

```markdown
**Changed**
- `src/auth/service.ts` — catch `TokenExpiredError` in `refreshSession` and return `401`

**Verification**
- `npm test -- tests/auth/service.test.ts` — PASS (6/6)

Skipped: full suite (single-module fix); no contract or schema changes.
```

---

## Benchmarks

<p align="center">
  <img src="./assets/token-comparison.svg" alt="Prompt footprint comparison: Baseline A ~646, Baseline B ~887, orces v2.0 ~995, Combined A+B ~1,533" width="100%" />
</p>

<br />

<p align="center">
  <img src="./assets/file-read-selectivity.svg" alt="File-read selectivity on 39–52 file repos: orces 23%–36% vs baselines 85%–100%" width="100%" />
</p>

| Metric | Result |
|---|---|
| **Prompt footprint (`SKILL.md`)** | **33 lines · 3,981 chars · ~995 est. tokens** (`~34%` lighter than combining A + B) |
| **File-read selectivity (39–52 file repos)** | **23%–36%** of files read vs **85%–100%** for baselines |
| **Large multi-domain speed & context** | Up to **28s / 6 turns** and **~27% lower context** on 52-file tasks |
| **Small backend vs combined (A + B)** | **138.9k vs 141.6k** context · **−7.2%** output tokens · **5 vs 6** tool calls |
| **Correctness** | **100% pass rate** across small, trapped backend, and multi-view UI runs |

| Skill | Lines | Characters | Est. Tokens (`chars / 4`) |
|---|---:|---:|---:|
| Baseline A (lightweight guideline) | 67 | 2,585 | ~646 |
| **`orces` (`v2.0`)** | **33** | **3,981** | **~995** |
| Baseline B (workflow guideline) | 52 | 3,548 | ~887 |
| Combined (Baseline A + B) | 119 | 6,133 | ~1,533 |

*Internal isolated benchmarks ran on synthetic repositories up to 52 files using the same model and starter files. Exact savings vary by model, host runtime, and caching; real 200+ file production testing for byte-stable `.orces/map.md` and 1 sub-agent escalation is still pending field validation.*

---

## Installation

```bash
git clone https://github.com/heliosparta18/orces-rules.git
./scripts/install.sh antigravity        # macOS / Linux
.\scripts\install.ps1 -Target cursor    # Windows PowerShell
```

Supports **Antigravity IDE**, **Claude Code**, **OpenCode**, **Cursor**, **Windsurf**, **Cline**, universal **`AGENTS.md` / `.agents/`**, and web chat uploads. See **[`INSTALL.md`](INSTALL.md)** for full per-tool setup.

> Add `.orces/` to your project's `.gitignore` so local maps stay out of version control.

---

## Usage

```text
/orces fix expired refresh tokens returning 500 instead of 401
/orces refactor billing webhook verification into a shared helper
/orces audit auth and orders modules for missing tenant checks
/orces rebuild
```

| Task | Use | Behavior |
|---|---|---|
| Clear 1–2 file edit in 1 domain | `/orces` (`S`) | Direct surgical edit, skips map & formal planning |
| Multi-file task (`< 15` src files) | `/orces` (`M`) | Solo direct mode, no map read/sync |
| Large repo (`≥ 15` src files, unclear path) | `/orces` (`M`/`L`) | Slice-only `.orces/map.md`; max 1 sub-agent if `L` |
| Major branch switch or merge | `/orces rebuild` | Rebuilds byte-stable `.orces/map.md` |

---

## Repository Structure

```text
orces-rules/
├── .agents/skills/orces/SKILL.md    # Universal skill pointer
├── .claude-plugin/plugin.json       # Claude Code plugin manifest
├── .clinerules/orces.md             # Thin Cline rule pointer
├── .cursor/rules/orces.mdc          # Thin Cursor rule pointer
├── .github/
│   ├── ISSUE_TEMPLATE/bug_report.md # Bug report template
│   ├── PULL_REQUEST_TEMPLATE.md     # PR checklist
│   └── workflows/check.yml          # CI check (budget, links, hygiene)
├── .opencode/skills/orces/SKILL.md  # Thin OpenCode skill pointer
├── .windsurf/rules/orces.md         # Thin Windsurf rule pointer
├── assets/
│   ├── before-after.svg             # Workflow contrast visual
│   ├── file-read-selectivity.svg    # 39–52 file-read selectivity chart
│   ├── logo.png                     # Monochrome conductor emblem
│   ├── routing-flow.svg             # S/M/L routing diagram
│   ├── social-preview.svg           # 1280×640 GitHub social preview
│   └── token-comparison.svg         # Prompt footprint chart
├── benchmarks/
│   ├── README.md                    # Benchmark methodology, tables & limits
│   └── results.json                 # Machine-readable benchmark summary
├── examples/
│   ├── 01-targeted-bugfix.md        # Single-agent bugfix walkthrough
│   └── 02-large-module-refactor.md  # Cross-module refactor with 1 sub-agent
├── references/
│   ├── full-protocol.md             # On-demand indexing & max-1 sub-agent contract
│   ├── map-template.md              # Deterministic byte-stable .orces/map.md template
│   ├── minecraft-fabric.md          # Optional on-demand Minecraft Fabric notes
│   └── flutter.md                   # Optional on-demand Flutter notes
├── scripts/
│   ├── check.mjs                    # Size, links, adapters & leakage checker
│   ├── install.ps1                  # PowerShell installer (Windows)
│   ├── install.sh                   # POSIX installer (macOS / Linux)
│   └── sync-adapters.mjs            # Generates thin adapters from SKILL.md
├── tests/
│   └── scenarios.md                 # 3 manual behavior smoke-test scenarios
├── AGENTS.md                        # Universal agent pointer
├── CHANGELOG.md
├── CONTRIBUTING.md
├── INSTALL.md                       # Full per-tool installation guide
├── LICENSE                          # MIT
├── README.md
├── RELEASE_NOTES.md                 # Draft GitHub Release notes for v2.0.0
├── SECURITY.md                      # Security & privacy policy
├── SKILL.md                         # Lean 33-line core protocol (single source of truth)
└── .gitignore
```

## Compatibility

Pure Markdown and fully standalone — no CLIs, MCP servers, plugins, or API keys required.

## License

[MIT](LICENSE)
