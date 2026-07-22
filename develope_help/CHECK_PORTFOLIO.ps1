# Portfolio 1.0 RC2 - kontrola publikacji
# Zgodne z Windows PowerShell 5.1 i PowerShell 7+

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$report = Join-Path $root 'PORTFOLIO_CHECK_REPORT.txt'

$missing = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)
$warnings = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)
$checked = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)
$ok = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)

function Add-Missing([string]$text) { if ($text) { [void]$missing.Add($text) } }
function Add-Warning([string]$text) { if ($text) { [void]$warnings.Add($text) } }
function Add-Ok([string]$text) { if ($text) { [void]$ok.Add($text) } }

function Is-ExternalOrDynamic([string]$value) {
    if ([string]::IsNullOrWhiteSpace($value)) { return $true }
    $v = $value.Trim()
    if ($v -match '^\s*(https?:|mailto:|tel:|data:|blob:|javascript:|#|//)') { return $true }
    if ($v -match '\$\{|\{\{|<%|%>|^\$|^@') { return $true }
    return $false
}

function Normalize-Reference([string]$value) {
    $v = $value.Trim().Trim('"').Trim("'")
    $v = $v -replace '\\', '/'
    $v = ($v -split '[?#]', 2)[0]
    try { $v = [System.Uri]::UnescapeDataString($v) } catch {}
    return $v.Trim()
}

function Test-Reference([string]$value, [string]$sourceFile, [bool]$rootRelative = $false) {
    if (Is-ExternalOrDynamic $value) { return }
    $v = Normalize-Reference $value
    if ([string]::IsNullOrWhiteSpace($v)) { return }

    # Nie traktujemy jako plikow zwyklych identyfikatorow/ustawien bez rozszerzenia i bez separatora.
    if (($v -notmatch '[./\\]') -and ($v -notmatch '\.[A-Za-z0-9]{1,8}$')) { return }

    if ($v -match '^[A-Za-z]:[\\/]' -or $v -match '^\\\\' -or $v -match '^file:') {
        Add-Warning "Sciezka lokalna/absolutna: $v (w: $sourceFile)"
        return
    }

    if ($v.StartsWith('/')) {
        Add-Warning "Sciezka zaczynajaca sie od /: $v (w: $sourceFile)"
        $v = $v.TrimStart('/')
        $rootRelative = $true
    }

    $sourceFull = Join-Path $root ($sourceFile -replace '/', '\\')
    if ($rootRelative) {
        $candidate = Join-Path $root ($v -replace '/', '\\')
    } else {
        $base = Split-Path -Parent $sourceFull
        $candidate = Join-Path $base ($v -replace '/', '\\')
    }

    try { $candidate = [System.IO.Path]::GetFullPath($candidate) } catch { return }
    if (-not $candidate.StartsWith([System.IO.Path]::GetFullPath($root), [System.StringComparison]::OrdinalIgnoreCase)) {
        Add-Warning "Odwolanie wychodzace poza katalog strony: $v (w: $sourceFile)"
        return
    }

    $display = "$sourceFile -> $v"
    if ([void]$checked.Add($display)) {
        if (Test-Path -LiteralPath $candidate) { Add-Ok $display } else { Add-Missing $display }
    }
}

function Get-RelativeName([string]$fullPath) {
    return $fullPath.Substring($root.Length).TrimStart('\\','/').Replace('\\','/')
}

# 1. Pliki obowiazkowe.
$required = @(
    'index.html',
    'manifest.webmanifest',
    'robots.txt',
    'sitemap.xml',
    'images/favicon/favicon.svg',
    'images/favicon/favicon-32.png',
    'images/favicon/apple-touch-icon.png',
    'vendor/pdfjs/pdf.min.mjs',
    'vendor/pdfjs/pdf.worker.min.mjs'
)
foreach ($item in $required) {
    $candidate = Join-Path $root ($item -replace '/', '\\')
    if (Test-Path -LiteralPath $candidate) { Add-Ok "Wymagany plik: $item" } else { Add-Missing "Wymagany plik: $item" }
}

# 2. Rzeczywiste atrybuty HTML: src/href/poster/content.
Get-ChildItem -LiteralPath $root -Recurse -File -Include *.html,*.htm | ForEach-Object {
    $source = Get-RelativeName $_.FullName
    $text = Get-Content -LiteralPath $_.FullName -Raw -ErrorAction SilentlyContinue
    if ($null -eq $text) { return }
    $pattern = '(?is)\b(?:src|href|poster)\s*=\s*["'']([^"'']+)["'']'
    foreach ($m in [regex]::Matches($text, $pattern)) { Test-Reference $m.Groups[1].Value $source $false }
    $ogPattern = '(?is)<meta[^>]+(?:property|name)\s*=\s*["''][^"'']+["''][^>]+content\s*=\s*["'']([^"'']+)["'']'
    foreach ($m in [regex]::Matches($text, $ogPattern)) { Test-Reference $m.Groups[1].Value $source $false }
}

# 3. CSS url(...), tylko wartosci statyczne.
Get-ChildItem -LiteralPath $root -Recurse -File -Include *.css | ForEach-Object {
    $source = Get-RelativeName $_.FullName
    $text = Get-Content -LiteralPath $_.FullName -Raw -ErrorAction SilentlyContinue
    if ($null -eq $text) { return }
    foreach ($m in [regex]::Matches($text, '(?is)url\(\s*["'']?([^"'')]+)["'']?\s*\)')) {
        Test-Reference $m.Groups[1].Value $source $false
    }
}

# 4. Markdown: obrazy i linki. Pomijamy kotwice i adresy zewnetrzne.
Get-ChildItem -LiteralPath $root -Recurse -File -Include *.md,*.markdown | ForEach-Object {
    $source = Get-RelativeName $_.FullName
    $text = Get-Content -LiteralPath $_.FullName -Raw -ErrorAction SilentlyContinue
    if ($null -eq $text) { return }
    foreach ($m in [regex]::Matches($text, '(?m)!?\[[^\]]*\]\(([^\s\)]+)(?:\s+["''][^"'']*["''])?\)')) {
        Test-Reference $m.Groups[1].Value $source $false
    }

    # Wybrane pola YAML/front matter, ktore rzeczywiscie przechowuja sciezki.
    foreach ($m in [regex]::Matches($text, '(?im)^\s*(?:logo|image|profile_image|cv_file|favicon|og_image|background|background_image|src|file)\s*:\s*["'']?([^"''\r\n#]+)')) {
        Test-Reference $m.Groups[1].Value $source $true
    }
}

# 5. JSON: project-files.json i inne jawne, statyczne sciezki do plikow.
Get-ChildItem -LiteralPath $root -Recurse -File -Include *.json | ForEach-Object {
    $source = Get-RelativeName $_.FullName
    $text = Get-Content -LiteralPath $_.FullName -Raw -ErrorAction SilentlyContinue
    if ($null -eq $text) { return }
    foreach ($m in [regex]::Matches($text, '(?is)["''](?:path|file|src|href|url|image|logo)["'']\s*:\s*["'']([^"'']+)["'']')) {
        Test-Reference $m.Groups[1].Value $source $true
    }
}

# 6. Podstawowe SEO w index.html.
$index = Join-Path $root 'index.html'
if (Test-Path -LiteralPath $index) {
    $indexText = Get-Content -LiteralPath $index -Raw
    $seoChecks = @{
        'title' = '<title>[^<]+</title>'
        'meta description' = '<meta[^>]+name=["'']description["'']'
        'canonical' = '<link[^>]+rel=["'']canonical["'']'
        'Open Graph title' = '<meta[^>]+property=["'']og:title["'']'
        'Open Graph image' = '<meta[^>]+property=["'']og:image["'']'
        'manifest' = '<link[^>]+rel=["'']manifest["'']'
        'favicon' = '<link[^>]+rel=["''][^"'']*icon[^"'']*["'']'
    }
    foreach ($name in $seoChecks.Keys) {
        if ($indexText -match $seoChecks[$name]) { Add-Ok "SEO: $name" } else { Add-Warning "Brak lub nierozpoznany wpis SEO: $name" }
    }
}

# Raport.
$timestamp = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
$status = if ($missing.Count -eq 0) { 'GOTOWE DO DALSZYCH TESTOW' } else { 'WYMAGA POPRAWEK' }
$lines = New-Object System.Collections.Generic.List[string]
$lines.Add('PORTFOLIO 1.0 RC2 - RAPORT KONTROLI')
$lines.Add("Data: $timestamp")
$lines.Add("Status: $status")
$lines.Add('')
$lines.Add("SPRAWDZONE ODNIESIENIA: $($checked.Count)")
$lines.Add("POPRAWNE: $($ok.Count)")
$lines.Add("BRAKUJACE: $($missing.Count)")
$lines.Add("OSTRZEZENIA: $($warnings.Count)")
$lines.Add('')
$lines.Add('==================== BRAKUJACE ====================')
if ($missing.Count -eq 0) { $lines.Add('Brak.') } else { foreach ($x in ($missing | Sort-Object)) { $lines.Add($x) } }
$lines.Add('')
$lines.Add('==================== OSTRZEZENIA ==================')
if ($warnings.Count -eq 0) { $lines.Add('Brak.') } else { foreach ($x in ($warnings | Sort-Object)) { $lines.Add($x) } }
$lines.Add('')
$lines.Add('==================== POPRAWNE =====================')
foreach ($x in ($ok | Sort-Object)) { $lines.Add($x) }

$lines | Set-Content -LiteralPath $report -Encoding UTF8
Get-Content -LiteralPath $report
Write-Host "`nRaport zapisano: $report"
if ($missing.Count -gt 0) { exit 1 } else { exit 0 }
