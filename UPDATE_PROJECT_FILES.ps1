$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$projectsRoot = Join-Path $PSScriptRoot "content\projekty"
$dataRoot = Join-Path $PSScriptRoot "data"
$outputFile = Join-Path $dataRoot "project-files.json"

if (-not (Test-Path $dataRoot)) {
    New-Item -ItemType Directory -Path $dataRoot | Out-Null
}

$index = [ordered]@{}
$ignoredNames = @("thumbs.db", "desktop.ini", ".ds_store")

Get-ChildItem -Path $projectsRoot -File -Filter "*.md" | Sort-Object Name | ForEach-Object {
    $projectKey = $_.BaseName
    $projectFolder = Join-Path $projectsRoot $projectKey
    $files = @()

    if (Test-Path $projectFolder -PathType Container) {
        Get-ChildItem -Path $projectFolder -File -Recurse |
            Where-Object {
                -not $_.Attributes.HasFlag([IO.FileAttributes]::Hidden) -and
                $ignoredNames -notcontains $_.Name.ToLowerInvariant()
            } |
            Sort-Object FullName |
            ForEach-Object {
                $relativeToSite = $_.FullName.Substring($PSScriptRoot.Length).TrimStart('\') -replace '\\','/'
                $relativeToProject = $_.FullName.Substring($projectFolder.Length).TrimStart('\') -replace '\\','/'
                $ext = $_.Extension.TrimStart('.').ToLowerInvariant()
                $viewer = switch -Regex ($ext) {
                    '^(png|jpg|jpeg|webp|gif|svg|bmp)$' { 'image'; break }
                    '^(mp4|webm|ogg|ogv|mov|m4v)$' { 'video'; break }
                    '^(mp3|wav|m4a|aac|flac)$' { 'audio'; break }
                    '^pdf$' { 'pdf'; break }
                    '^(txt|md|csv|json|xml|log)$' { 'text'; break }
                    default { 'download' }
                }
                $files += [ordered]@{
                    name = $_.Name
                    relative_name = $relativeToProject
                    path = $relativeToSite
                    extension = $ext
                    viewer = $viewer
                    size_bytes = $_.Length
                }
            }
    }

    $index[$projectKey] = $files
}

$index | ConvertTo-Json -Depth 6 | Set-Content -Path $outputFile -Encoding UTF8
Write-Host "Zaktualizowano indeks plikow projektow: $outputFile" -ForegroundColor Green
