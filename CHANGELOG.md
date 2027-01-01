# Changelog

All notable changes to `orces-rules` are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- Visual assets in `assets/`: `logo.png`, `routing-flow.svg`, `token-comparison.svg`, and `before-after.svg`.
- Benchmark docs and structured metrics in `benchmarks/` (`README.md`, `results.json`).
- Manual behavior checks in `tests/scenarios.md` (reusing `scripts/check.mjs` instead of duplicating a check runner).
- Repository automation in `scripts/` (`check.mjs`, `install.sh`, `install.ps1`) and CI workflow `.github/workflows/check.yml`.
- Contribution guide (`CONTRIBUTING.md`) and changelog (`CHANGELOG.md`).
- Optional on-demand stack notes: `references/minecraft-fabric.md` and `references/flutter.md`.
- Thin single-source-of-truth multi-platform adapters: `.claude-plugin/plugin.json`, `.cursor/rules/orces.mdc`, `.windsurf/rules/orces.md`, `.opencode/skills/orces/SKILL.md`, and `AGENTS.md`.

### Changed
- Rewrote `README.md` in a punchy, visual-first English layout embedding the conductor logo and monochrome SVG diagrams.
- Tightened the output rule in `SKILL.md` to `no status narration, no filler, max 1 line per section` (including `none` + 1-line reason on 0-edit runs).
- Extended `scripts/check.mjs` to validate relative links in `benchmarks/` and `tests/`, scan `.mdc` files, and verify adapter presence plus `.claude-plugin/plugin.json` validity.
- Extended `scripts/install.sh` and `scripts/install.ps1` to support `windsurf` alongside `antigravity`, `claude`, `opencode`, and `cursor`.

### Removed
- None.

### Fixed
- None.

### Verified
- `node scripts/check.mjs` passes (size budget `≤ 1,050` est. tokens, relative links, JSON validity, and no local-path or forbidden-name leakage).
- Manual validation scenarios documented in `tests/scenarios.md`: ambiguous prompt (surface assumptions before editing), 0-hit refactor (0 edits + concise report), and audit/unused-import check (silent execution + tight summary).
- **Decisions / skipped:** Kept a single `scripts/check.mjs` runner (no duplicate `tests/check-repo.mjs`) and thin pointer adapters instead of copying `SKILL.md` or duplicating `references/` files.

## [v2.0.0] - 2027-01-01 (`a71e8d4`, tag `v2.0`)

### Added
- Progressive disclosure with `references/full-protocol.md` (loaded strictly on demand) and `S` / `M` / `L` auto-sizing.
- Persistent `Conventions & Do-Not-Touch` map section (≤ 8 lines) in `references/map-template.md`.
- Pre-edit `M/L gate` checking root owner, `callers/config/exports`, and simpler option before editing.
- Brief fidelity, silent execution, expanded `S` / Fast-path (clear 1–2 file tasks in 1 domain), and 3+ repeat local helper deduplication.
- `.gitignore` exclusion for local `test-skill/` benchmark experiments.

### Changed
- Tightened `SKILL.md` to **33 lines / 3,981 chars / ~995 est. tokens** (`chars / 4`) — `~34%` lighter than combining two reference coding-discipline baselines (`~1,533` est. tokens; Baseline A `~646`, Baseline B `~887`).
- Inserted 6 coding-discipline micro-rules: `state assumptions`, `delete > add`, `no speculative abstractions`, `no unrelated refactors or formatting churn`, `fix failures before reporting done`, and `` `shortcut:` <limit, upgrade> ``.
- Switched `.orces/map.md` to deterministic, alphabetically sorted, byte-stable slice-only lookup (removed volatile timestamps and commit hashes).
- Updated `README.md` with English documentation, prompt-size comparison table, and concise benchmark summary.

### Removed
- Volatile `updated:` / `rev:` metadata from `.orces/map.md` templates and inline fallback.
- Mandatory checklist tool (`update_steps`) and per-phase status message requirements from `SKILL.md`.

### Fixed
- Forbid guessing unverified file paths before confirming via map or one narrow listing.
- Prevented eager loading of `references/full-protocol.md` and `.orces/map.md` on small (`< 15` source files) or clear-target tasks.

### Verified
- Clean text check passed (no local paths or third-party skill names).
- Tagged `v2.0` and pushed to `main` (`a71e8d4`).

## [v1.0.0] - 2026-12-31 (`11a1d22`)

### Added
- Initial standalone `/orces` skill protocol (`SKILL.md`), `references/map-template.md`, `examples/01-targeted-bugfix.md`, `examples/02-large-module-refactor.md`, `README.md`, `LICENSE` (MIT), and `.gitignore`.
- One-time `.orces/map.md` structural indexing, map-first navigation, single-agent default (max 1 sub-agent escalation), surgical edits, safety gate, and targeted verification.
