import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const maxEstTokens = 1050;
const errors = [];

// 1. SKILL.md size budget
const skillPath = path.join(root, "SKILL.md");
const skillRaw = fs.readFileSync(skillPath, "utf8");
const skillLines = skillRaw.replace(/\r?\n$/, "").split(/\r?\n/).length;
const skillChars = skillRaw.length;
const skillTokens = Math.round(skillChars / 4);
console.log(`SKILL.md: ${skillLines} lines | ${skillChars} chars | ~${skillTokens} est. tokens (limit ${maxEstTokens})`);
if (skillTokens > maxEstTokens) {
  errors.push(`SKILL.md exceeds budget: ~${skillTokens} > ${maxEstTokens} est. tokens`);
}

// 2. Relative link validation in README.md and markdown docs in references/, benchmarks/, tests/
const mdFiles = ["README.md", "INSTALL.md"];
for (const sub of ["references", "benchmarks", "tests"]) {
  const subDir = path.join(root, sub);
  if (!fs.existsSync(subDir)) continue;
  for (const f of fs.readdirSync(subDir)) {
    if (f.endsWith(".md")) mdFiles.push(path.join(sub, f));
  }
}

const linkPatterns = [
  /\[[^\]]*\]\(([^)]+)\)/g,
  /<img[^>]+src="([^"]+)"/g
];

for (const relFile of mdFiles) {
  const fullFile = path.join(root, relFile);
  const content = fs.readFileSync(fullFile, "utf8");
  const baseDir = path.dirname(fullFile);
  for (const re of linkPatterns) {
    let m;
    while ((m = re.exec(content)) !== null) {
      const target = m[1].trim().split("#")[0];
      if (!target || /^(https?:|mailto:|data:)/i.test(target)) continue;
      if (target.includes("<") || target.includes(">")) continue;
      const resolved = path.resolve(baseDir, target);
      if (!fs.existsSync(resolved)) {
        errors.push(`Broken link in ${relFile}: ${target}`);
      }
    }
  }
}

// 3. Leakage check (local paths & forbidden names)
const skipDirs = new Set([".git", "test-skill", ".orces", "node_modules"]);
const textExts = new Set([".md", ".mdc", ".svg", ".yml", ".yaml", ".sh", ".ps1", ".mjs", ".js", ".json", ".txt", ".gitignore"]);
// Build regex from split tokens so this checker never matches itself
const forbidden = [
  { label: "Windows drive path", re: /[A-Za-z]:\\\\/ },
  { label: "macOS home path", re: /\/Users\/[A-Za-z0-9._-]+/ },
  { label: "forbidden term", re: new RegExp("code" + "graph", "i") },
  { label: "forbidden term", re: new RegExp("kar" + "pathy", "i") },
  { label: "forbidden term", re: new RegExp("pony" + "tail", "i") }
];

function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skipDirs.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      walk(full);
    } else {
      const rel = path.relative(root, full).replaceAll("\\", "/");
      if (rel === "scripts/check.mjs") continue;
      const ext = path.extname(ent.name).toLowerCase() || ent.name.toLowerCase();
      if (!textExts.has(ext)) continue;
      const lines = fs.readFileSync(full, "utf8").split(/\r?\n/);
      lines.forEach((line, idx) => {
        for (const rule of forbidden) {
          if (rule.re.test(line)) {
            errors.push(`${rule.label} in ${rel}:${idx + 1}: ${line.trim()}`);
          }
        }
      });
    }
  }
}

// 4. Adapter presence & JSON validity
const adapterFiles = [
  ".agents/skills/orces/SKILL.md",
  ".claude-plugin/plugin.json",
  ".clinerules/orces.md",
  ".cursor/rules/orces.mdc",
  ".opencode/skills/orces/SKILL.md",
  ".windsurf/rules/orces.md",
  "AGENTS.md"
];
for (const af of adapterFiles) {
  const full = path.join(root, af);
  if (!fs.existsSync(full)) {
    errors.push(`Missing adapter file: ${af}`);
  } else if (af.endsWith(".json")) {
    try { JSON.parse(fs.readFileSync(full, "utf8")); }
    catch (err) { errors.push(`Invalid JSON in ${af}: ${err.message}`); }
  }
}

walk(root);

if (errors.length > 0) {
  console.error("\nCHECK FAILED:");
  for (const e of errors) console.error(`- ${e}`);
  process.exit(1);
}
console.log("CHECK PASSED: size budget, relative links, and hygiene are clean.");
