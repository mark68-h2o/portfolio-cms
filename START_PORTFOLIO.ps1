$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
$port = 9999
Start-Process "http://localhost:$port"
try { py -m http.server $port } catch { python -m http.server $port }
