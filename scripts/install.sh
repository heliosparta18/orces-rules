#!/usr/bin/env sh
set -eu

TOOL="${1:-antigravity}"
SCOPE="${2:-global}"
ROOT="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"

case "$TOOL:$SCOPE" in
  antigravity:global) DEST="$HOME/.gemini/config/skills/orces" ;;
  claude:global)      DEST="$HOME/.claude/skills/orces" ;;
  claude:project)     DEST=".claude/skills/orces" ;;
  opencode:global)    DEST="$HOME/.config/opencode/skills/orces" ;;
  opencode:project)   DEST=".opencode/skills/orces" ;;
  cursor:*)
    mkdir -p ".cursor/rules"
    cp "$ROOT/SKILL.md" ".cursor/rules/orces.mdc"
    rm -rf ".cursor/rules/references"
    cp -r "$ROOT/references" ".cursor/rules/references"
    echo "Installed orces into .cursor/rules/"
    exit 0
    ;;
  windsurf:*)
    mkdir -p ".windsurf/rules"
    cp "$ROOT/SKILL.md" ".windsurf/rules/orces.md"
    rm -rf ".windsurf/rules/references"
    cp -r "$ROOT/references" ".windsurf/rules/references"
    echo "Installed orces into .windsurf/rules/"
    exit 0
    ;;
  cline:*)
    mkdir -p ".clinerules"
    cp "$ROOT/SKILL.md" ".clinerules/orces.md"
    rm -rf ".clinerules/references"
    cp -r "$ROOT/references" ".clinerules/references"
    echo "Installed orces into .clinerules/"
    exit 0
    ;;
  *)
    echo "Usage: $0 [antigravity|claude|opencode|cursor|windsurf|cline] [global|project]" >&2
    exit 1
    ;;
esac

mkdir -p "$DEST"
cp "$ROOT/SKILL.md" "$DEST/SKILL.md"
rm -rf "$DEST/references"
cp -r "$ROOT/references" "$DEST/references"
echo "Installed orces into $DEST"
