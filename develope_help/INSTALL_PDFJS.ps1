$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$target = Join-Path $root 'vendor\pdfjs'
New-Item -ItemType Directory -Force -Path $target | Out-Null
$zip = Join-Path $env:TEMP 'pdfjs-5.4.530-dist.zip'
$url = 'https://github.com/mozilla/pdf.js/releases/download/v5.4.530/pdfjs-5.4.530-dist.zip'
Write-Host 'Pobieranie PDF.js 5.4.530...'
Invoke-WebRequest -Uri $url -OutFile $zip -UseBasicParsing
$tmp = Join-Path $env:TEMP ('pdfjs-' + [guid]::NewGuid())
Expand-Archive -Path $zip -DestinationPath $tmp -Force
Copy-Item (Join-Path $tmp 'build\pdf.mjs') (Join-Path $target 'pdf.min.mjs') -Force
Copy-Item (Join-Path $tmp 'build\pdf.worker.mjs') (Join-Path $target 'pdf.worker.min.mjs') -Force
Copy-Item (Join-Path $tmp 'LICENSE') (Join-Path $target 'LICENSE') -Force
Remove-Item $tmp -Recurse -Force
Remove-Item $zip -Force
Write-Host 'PDF.js zostal zapisany lokalnie w vendor\pdfjs.' -ForegroundColor Green
