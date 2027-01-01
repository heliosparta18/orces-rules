# Security Policy

## Scope

`orces-rules` is a **pure Markdown** skill protocol:

- **Zero telemetry** and zero analytics.
- **Zero external network calls** at runtime.
- **Zero hidden scripts or binaries** executed automatically when the skill is loaded.

Optional helper scripts under `scripts/` (`check.mjs`, `install.sh`, `install.ps1`, `sync-adapters.mjs`) are plain, auditable local utilities you run explicitly.

## Reporting a Vulnerability or Data Leak

If you spot an unintended local path leak, unsafe rule, or script issue:

1. Open a private advisory via GitHub **Security → Report a vulnerability** on this repository (preferred for sensitive findings), or
2. Open a [GitHub Issue](https://github.com/heliosparta18/orces-rules/issues) for non-sensitive bugs or hygiene fixes.

Please include the affected file path and minimal reproduction steps.
