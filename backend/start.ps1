# F.R.I.D.A.Y. Startup Script
# Run: .\start.ps1
# Stop: Press Ctrl+C (all processes will be killed automatically)

Write-Host "=== F.R.I.D.A.Y. STARTUP SEQUENCE ===" -ForegroundColor Cyan

# Load all environment variables from .env file automatically
Get-Content .env | Where-Object { $_ -notmatch "^#" -and $_ -match "=" } | ForEach-Object {
    $parts = $_ -split "=", 2
    $key = $parts[0].Trim()
    $value = $parts[1].Trim()
    Set-Item -Path "env:$key" -Value $value
}
Set-Item -Path "env:PYTHONPATH" -Value "."

Write-Host "[1/2] Starting API Server (Token Generator) in new window..." -ForegroundColor Yellow
$backendDir = $PWD.Path
$apiProc = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendDir'; .\venv\Scripts\Activate.ps1; `$env:PYTHONPATH='.'; Get-Content .env | Where-Object { `$_ -notmatch '^#' -and `$_ -match '=' } | ForEach-Object { `$p = `$_ -split '=',2; Set-Item -Path ('env:' + `$p[0].Trim()) -Value `$p[1].Trim() }; python app/main.py" -PassThru

Start-Sleep -Seconds 2

Write-Host "[2/2] Starting F.R.I.D.A.Y. Voice Agent..." -ForegroundColor Yellow
Write-Host ""
Write-Host ">>> GO TO YOUR BROWSER AND CLICK 'ESTABLISH LINK' <<<" -ForegroundColor Green
Write-Host ">>> Press Ctrl+C here to stop everything <<<" -ForegroundColor Red
Write-Host ""

# Run the agent and capture its process
$agentProc = Start-Process python -ArgumentList "app/voice/agent.py", "start" -PassThru -NoNewWindow

# Wait and handle Ctrl+C cleanly
try {
    $agentProc.WaitForExit()
} finally {
    Write-Host ""
    Write-Host "Shutting down F.R.I.D.A.Y...." -ForegroundColor Red
    # Kill agent and API server
    if (-not $agentProc.HasExited) { $agentProc.Kill() }
    if (-not $apiProc.HasExited) { $apiProc.Kill() }
    # Kill any remaining python worker processes
    Get-Process python -ErrorAction SilentlyContinue | Stop-Process -Force
    Write-Host "All systems offline." -ForegroundColor DarkGray
}
