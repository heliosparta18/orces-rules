# Contributing

Keep `orces-rules` lean, practical, and dependency-free.

## Rules
- **Protect `SKILL.md` budget:** Keep `SKILL.md` concise and under **~1,050 estimated tokens** (`chars / 4`). Put stack-specific or long guidance in `references/` instead.
- **Zero bloat:** No external dependencies, dummy folders, or filler documentation.
- **Clean public content:** Never commit local file paths, credentials, temporary experiment folders, or third-party skill names.
- **Run checks before PR:** Run `node scripts/check.mjs` and confirm it exits with code `0`.

## Pull Requests
1. Make one focused change per PR.
2. Explain *why* the rule helps real coding tasks (include a concrete example if possible).
3. Ensure CI (`check`) passes cleanly.
