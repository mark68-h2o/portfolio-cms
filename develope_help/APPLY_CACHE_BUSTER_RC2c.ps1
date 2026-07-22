$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Index = Join-Path $Root "index.html"
if (-not (Test-Path $Index)) { throw "Nie znaleziono index.html w katalogu: $Root" }
$Text = [System.IO.File]::ReadAllText($Index)
$Version = "1.0.4"
$Targets = @(
  "components/top-menu/top-menu.css",
  "components/top-menu/top-menu.js",
  "components/knowledge-explorer/knowledge-explorer.css",
  "components/knowledge-explorer/knowledge-explorer.js"
)
foreach ($Target in $Targets) {
  $Escaped = [regex]::Escape($Target)
  $Text = [regex]::Replace($Text, $Escaped + '(?:\?v=[^"''<> ]+)?', $Target + '?v=' + $Version)
}
[System.IO.File]::WriteAllText($Index, $Text, (New-Object System.Text.UTF8Encoding($false)))
Write-Host "Gotowe. Dodano wersje zasobow v=$Version do index.html." -ForegroundColor Green
Write-Host "Na telefonie otworz strone z parametrem: ?v=$Version" -ForegroundColor Cyan
