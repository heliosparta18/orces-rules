# Installation Guide

`SKILL.md` is the single source of truth. Copy `SKILL.md` (and `references/` for on-demand protocol & stack notes) into your tool's skill/rules directory.

```bash
git clone https://github.com/heliosparta18/orces-rules.git
```

## Quick Install Scripts

```bash
# macOS / Linux (antigravity | claude | opencode | cursor | windsurf | cline)
./scripts/install.sh antigravity
./scripts/install.sh claude project
```

```powershell
# Windows PowerShell (antigravity | claude | opencode | cursor | windsurf | cline)
.\scripts\install.ps1 -Target antigravity
.\scripts\install.ps1 -Target cursor
```

## Manual Setup by Tool

### Antigravity IDE
- **macOS / Linux:** `~/.gemini/config/skills/orces/`
- **Windows:** `$env:USERPROFILE\.gemini\config\skills\orces\`

```bash
mkdir -p ~/.gemini/config/skills/orces
cp -r orces-rules/SKILL.md orces-rules/references ~/.gemini/config/skills/orces/
```

*(Tip on Windows: use `mklink /J "$env:USERPROFILE\.gemini\config\skills\orces" "<repo-path>"` to auto-sync local edits.)*

### Claude Code
- **Global:** `~/.claude/skills/orces/`
- **Project:** `.claude/skills/orces/`
- This repo also includes `.claude-plugin/plugin.json` for plugin-aware setups.

```bash
mkdir -p ~/.claude/skills/orces
cp -r orces-rules/SKILL.md orces-rules/references ~/.claude/skills/orces/
```

### OpenCode
- **Global:** `~/.config/opencode/skills/orces/`
- **Project:** `.opencode/skills/orces/`

```bash
mkdir -p ~/.config/opencode/skills/orces
cp -r orces-rules/SKILL.md orces-rules/references ~/.config/opencode/skills/orces/
```

### Cursor
```bash
mkdir -p .cursor/rules
cp orces-rules/SKILL.md .cursor/rules/orces.mdc
cp -r orces-rules/references .cursor/rules/references
```

### Windsurf
```bash
mkdir -p .windsurf/rules
cp orces-rules/SKILL.md .windsurf/rules/orces.md
cp -r orces-rules/references .windsurf/rules/references
```

### Cline
```bash
mkdir -p .clinerules
cp orces-rules/SKILL.md .clinerules/orces.md
cp -r orces-rules/references .clinerules/references
```

### Universal (`AGENTS.md` / `.agents/`)
Tools that auto-read `AGENTS.md` or `.agents/skills/` pick up the root pointer automatically when working inside this repo.

### Web Chat (Claude.ai / ChatGPT)
Upload `SKILL.md` directly to a conversation or Project/Custom GPT instructions, then start prompts with `/orces <task>`. Attach only the needed file from `references/` (e.g., `minecraft-fabric.md` or `flutter.md`) if relevant.

## Project Hygiene
Add `.orces/` to your project's `.gitignore` so local project maps stay out of version control.
