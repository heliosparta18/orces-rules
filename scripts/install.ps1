param(
  [ValidateSet("antigravity", "claude", "opencode", "cursor", "windsurf", "cline")]
  [string]$Target = "antigravity",
  [switch]$Project
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot

if ($Target -eq "cursor") {
  New-Item -ItemType Directory -Path ".cursor/rules" -Force | Out-Null
  Copy-Item -LiteralPath "$root\SKILL.md" -Destination ".cursor/rules/orces.mdc" -Force
  if (Test-Path ".cursor/rules/references") { Remove-Item -LiteralPath ".cursor/rules/references" -Recurse -Force }
  Copy-Item -LiteralPath "$root\references" -Destination ".cursor/rules/references" -Recurse -Force
  Write-Host "Installed orces into .cursor/rules/"
  exit 0
}

if ($Target -eq "windsurf") {
  New-Item -ItemType Directory -Path ".windsurf/rules" -Force | Out-Null
  Copy-Item -LiteralPath "$root\SKILL.md" -Destination ".windsurf/rules/orces.md" -Force
  if (Test-Path ".windsurf/rules/references") { Remove-Item -LiteralPath ".windsurf/rules/references" -Recurse -Force }
  Copy-Item -LiteralPath "$root\references" -Destination ".windsurf/rules/references" -Recurse -Force
  Write-Host "Installed orces into .windsurf/rules/"
  exit 0
}

if ($Target -eq "cline") {
  New-Item -ItemType Directory -Path ".clinerules" -Force | Out-Null
  Copy-Item -LiteralPath "$root\SKILL.md" -Destination ".clinerules/orces.md" -Force
  if (Test-Path ".clinerules/references") { Remove-Item -LiteralPath ".clinerules/references" -Recurse -Force }
  Copy-Item -LiteralPath "$root\references" -Destination ".clinerules/references" -Recurse -Force
  Write-Host "Installed orces into .clinerules/"
  exit 0
}

$dest = switch ($Target) {
  "antigravity" { "$env:USERPROFILE\.gemini\config\skills\orces" }
  "claude"      { if ($Project) { ".claude\skills\orces" } else { "$env:USERPROFILE\.claude\skills\orces" } }
  "opencode"    { if ($Project) { ".opencode\skills\orces" } else { "$env:USERPROFILE\.config\opencode\skills\orces" } }
}

New-Item -ItemType Directory -Path $dest -Force | Out-Null
Copy-Item -LiteralPath "$root\SKILL.md" -Destination "$dest\SKILL.md" -Force
if (Test-Path "$dest\references") { Remove-Item -LiteralPath "$dest\references" -Recurse -Force }
Copy-Item -LiteralPath "$root\references" -Destination "$dest\references" -Recurse -Force
Write-Host "Installed orces into $dest"
