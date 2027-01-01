import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const skillPath = path.join(root, "SKILL.md");
const raw = fs.readFileSync(skillPath, "utf8");

// Parse minimal YAML frontmatter from SKILL.md (single source of truth)
const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
if (!fmMatch) throw new Error("SKILL.md is missing YAML frontmatter");
const fm = fmMatch[1];
const getField = (key) => {
  const m = fm.match(new RegExp(`^${key}:\\s*(.+)$`, "m"));
  return m ? m[1].trim() : "";
};

const name = getField("name") || "orces";
const description = getField("description");
const triggers = getField("triggers") || '["/orces", "/orces rebuild"]';

function write(relPath, content) {
  const full = path.join(root, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
  console.log(`synced ${relPath}`);
}

write(
  ".claude-plugin/plugin.json",
  JSON.stringify(
    {
      name,
      version: "2.0.0",
      description: "Solo-first, token-efficient engineering skill triggered via /orces.",
      license: "MIT",
      repository: "https://github.com/heliosparta18/orces-rules"
    },
    null,
    2
  ) + "\n"
);

write(
  ".agents/skills/orces/SKILL.md",
  `---
name: ${name}
description: ${description}
triggers: ${triggers}
---

Read and strictly follow \`../../../SKILL.md\` as the single source of truth. Load \`../../../references/\` files only on demand when triggered by \`SKILL.md\` or the active stack.
`
);

write(
  ".opencode/skills/orces/SKILL.md",
  `---
name: ${name}
description: ${description}
triggers: ${triggers}
---

Read and strictly follow \`../../../SKILL.md\` as the single source of truth. Load \`../../../references/\` files only on demand when triggered by \`SKILL.md\` or the active stack.
`
);

write(
  ".cursor/rules/orces.mdc",
  `---
description: ${description}
globs:
alwaysApply: false
---

When the user invokes \`/orces\` (or \`/orces rebuild\`), read and strictly follow \`SKILL.md\` at the repository root. Load files under \`references/\` only when explicitly triggered by \`SKILL.md\` or the matching stack (\`minecraft-fabric.md\`, \`flutter.md\`).
`
);

write(
  ".windsurf/rules/orces.md",
  `# ${name}

When the user invokes \`/orces\` (or \`/orces rebuild\`), read and strictly follow \`SKILL.md\` at the repository root. Load files under \`references/\` only when triggered by \`SKILL.md\` or the matching stack (\`minecraft-fabric.md\`, \`flutter.md\`).
`
);

write(
  ".clinerules/orces.md",
  `# ${name}

When the user invokes \`/orces\` (or \`/orces rebuild\`), read and strictly follow \`SKILL.md\` at the repository root. Load files under \`references/\` only when triggered by \`SKILL.md\` or the matching stack (\`minecraft-fabric.md\`, \`flutter.md\`).
`
);

write(
  "AGENTS.md",
  `# Agent Instructions

When the user invokes \`/orces\` (or \`/orces rebuild\`), read and strictly follow \`SKILL.md\` at the repository root (single source of truth).

Load \`references/\` files **only** on demand:
- \`references/full-protocol.md\` — first-time map build, \`/orces rebuild\`, max-1 sub-agent escalation, or after 2 failed attempts
- \`references/map-template.md\` — creating a byte-stable \`.orces/map.md\`
- \`references/minecraft-fabric.md\` — Minecraft Fabric projects
- \`references/flutter.md\` — Flutter / Dart projects
`
);
