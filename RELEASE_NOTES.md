# Release Notes — `v2.0.0`

Solo-first, token-efficient coding discipline for AI agents in one **33-line `SKILL.md`**.

## Highlights
- **Tighter core rules:** `state assumptions`, `delete > add`, `no speculative abstractions`, `callers/config/exports` gate, `no unrelated refactors or formatting churn`, `fix failures before reporting done`, and `` `shortcut:` <limit, upgrade> ``.
- **Silent & fast execution:** Expanded `S` / Fast-path (clear 1–2 file tasks in 1 domain), brief fidelity, anti-path-guessing, 3+ repeat local helper deduplication, and concise reporting (`no status narration, no filler, max 1 line per section`).
- **Cache-friendly map lookup:** Deterministic, alphabetically sorted, byte-stable `.orces/map.md` with slice-only reading and no volatile timestamps or hashes.
- **Multi-tool adapters & installers:** Single-source-of-truth adapters for Antigravity IDE, Claude Code, OpenCode, Cursor, Windsurf, Cline, and universal `AGENTS.md` / `.agents/`, plus `scripts/sync-adapters.mjs`, `scripts/install.sh`, and `scripts/install.ps1`.
- **Visual docs & CI:** Monochrome logo + SVG diagrams (`assets/`), `benchmarks/`, `tests/scenarios.md`, `INSTALL.md`, `CONTRIBUTING.md`, `SECURITY.md`, and GitHub Actions check workflow (`.github/workflows/check.yml`).

## Prompt Footprint (`chars / 4`)

| Setup | Lines | Characters | Est. Tokens |
|---|---:|---:|---:|
| Baseline A | 67 | 2,585 | ~646 |
| **`orces` (`v2.0`)** | **33** | **3,981** | **~995** |
| Baseline B | 52 | 3,548 | ~887 |
| Combined A + B | 119 | 6,133 | ~1,533 |

*~34% lighter than combining both baselines. On 39–52 file synthetic repos, `orces` read 23%–36% of files vs 85%–100% for baselines.*

## Quick Install

```bash
git clone https://github.com/heliosparta18/orces-rules.git
cd orces-rules
./scripts/install.sh antigravity        # macOS / Linux (antigravity|claude|opencode|cursor|windsurf|cline)
.\scripts\install.ps1 -Target cursor    # Windows PowerShell
```
