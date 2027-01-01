# Agent Instructions

When the user invokes `/orces` (or `/orces rebuild`), read and strictly follow `SKILL.md` at the repository root (single source of truth).

Load `references/` files **only** on demand:
- `references/full-protocol.md` — first-time map build, `/orces rebuild`, max-1 sub-agent escalation, or after 2 failed attempts
- `references/map-template.md` — creating a byte-stable `.orces/map.md`
- `references/minecraft-fabric.md` — Minecraft Fabric projects
- `references/flutter.md` — Flutter / Dart projects
