param(
  [string]$Category = "",
  [string]$Skill = "",
  [switch]$All,
  [ValidateSet("all","agents","gemini","claude","codex")]
  [string]$Target = "all"
)

$Root = Split-Path -Parent $PSScriptRoot
$CatsDir = Join-Path $Root "categories"
if (!(Test-Path $CatsDir)) { throw "categories directory not found at $CatsDir" }

$targets = @()
if ($Target -in @("all","agents")) { $targets += (Join-Path $env:USERPROFILE ".agents\skills") }
if ($Target -in @("all","gemini")) { $targets += (Join-Path $env:USERPROFILE ".gemini\config\skills") }
if ($Target -in @("all","claude")) { $targets += (Join-Path $env:USERPROFILE ".claude\skills") }
if ($Target -in @("all","codex"))  { $targets += (Join-Path $env:USERPROFILE ".codex\skills") }

foreach ($t in $targets) { New-Item -ItemType Directory -Force -Path $t | Out-Null }

$toInstall = @()
if ($Skill) {
  $found = Get-ChildItem $CatsDir -Directory | ForEach-Object {
    $p = Join-Path $_.FullName $Skill
    if (Test-Path $p) { Get-Item $p }
  }
  $toInstall += $found
} elseif ($Category) {
  $p = Join-Path $CatsDir $Category
  if (!(Test-Path $p)) { throw "Category not found: $Category" }
  $toInstall += Get-ChildItem $p -Directory
} elseif ($All) {
  $toInstall += Get-ChildItem $CatsDir -Directory | ForEach-Object { Get-ChildItem $_.FullName -Directory }
} else {
  Write-Host "Usage:"
  Write-Host "  .\scripts\install.ps1 -Skill ffmpeg-skill"
  Write-Host "  .\scripts\install.ps1 -Category 01-video-editing"
  Write-Host "  .\scripts\install.ps1 -All -Target claude"
  exit 0
}

foreach ($s in $toInstall) {
  foreach ($t in $targets) {
    $dst = Join-Path $t $s.Name
    if (Test-Path $dst) { Remove-Item -Recurse -Force $dst }
    Copy-Item -Recurse -Force $s.FullName $dst
  }
  Write-Host "Installed: $($s.Name) -> $($targets.Count) target(s)" -ForegroundColor Green
}
