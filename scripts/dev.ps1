# Sea Dental Clinic - Hybrid Go 1.25 + Next.js 16 Runner
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot

Write-Host "Starting Sea Dental Go Optimization Backend on http://127.0.0.1:8080 ..." -ForegroundColor Cyan
$goProc = Start-Process -FilePath "$root\backend-go\sea-dental-server.exe" -WorkingDirectory "$root\backend-go" -PassThru -NoNewWindow

try {
    Write-Host "Starting Sea Dental Next.js Frontend on http://127.0.0.1:3000 ..." -ForegroundColor Cyan
    Push-Location "$root\frontend-next"
    $env:GO_BACKEND_URL = "http://127.0.0.1:8080"
    npm run dev
} finally {
    Pop-Location -ErrorAction SilentlyContinue
    if ($goProc -and -not $goProc.HasExited) {
        Stop-Process -Id $goProc.Id -Force -ErrorAction SilentlyContinue
    }
}