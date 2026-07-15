$COMFYUI_DIR = "c:\Users\pc\CascadeProjects\ai influencer\ComfyUI"
$BACKEND_DIR = "c:\Users\pc\CascadeProjects\ai influencer\AI-Influencer-Factory\backend"
$FRONTEND_DIR = "c:\Users\pc\CascadeProjects\ai influencer\AI-Influencer-Factory\frontend"
$PYTHON = "C:\AIF-venv\Scripts\python.exe"

Write-Host "=== AI Influencer Factory - Iniciando servicos ===" -ForegroundColor Cyan

# Verificar se ComfyUI ja esta rodando
$comfyRunning = (Get-NetTCPConnection -LocalPort 8188 -ErrorAction SilentlyContinue) -ne $null
if ($comfyRunning) {
    Write-Host "[OK] ComfyUI ja esta rodando na porta 8188" -ForegroundColor Green
} else {
    Write-Host "[...] Iniciando ComfyUI..." -ForegroundColor Yellow
    Start-Process -WindowStyle Minimized -FilePath $PYTHON -ArgumentList "main.py" -WorkingDirectory $COMFYUI_DIR
    Start-Sleep -Seconds 5
    Write-Host "[OK] ComfyUI iniciado na porta 8188" -ForegroundColor Green
}

# Verificar se backend ja esta rodando
$backendRunning = (Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue) -ne $null
if ($backendRunning) {
    Write-Host "[OK] Backend ja esta rodando na porta 8000" -ForegroundColor Green
} else {
    Write-Host "[...] Iniciando Backend..." -ForegroundColor Yellow
    Start-Process -WindowStyle Minimized -FilePath $PYTHON -ArgumentList "-m","uvicorn","app.main:app","--reload","--port","8000" -WorkingDirectory $BACKEND_DIR
    Start-Sleep -Seconds 3
    Write-Host "[OK] Backend iniciado na porta 8000" -ForegroundColor Green
}

# Verificar se frontend ja esta rodando
$frontendRunning = (Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue) -ne $null
if ($frontendRunning) {
    Write-Host "[OK] Frontend ja esta rodando na porta 5173" -ForegroundColor Green
} else {
    Write-Host "[...] Iniciando Frontend..." -ForegroundColor Yellow
    Start-Process -WindowStyle Minimized -FilePath "npm" -ArgumentList "run","dev" -WorkingDirectory $FRONTEND_DIR
    Start-Sleep -Seconds 3
    Write-Host "[OK] Frontend iniciado na porta 5173" -ForegroundColor Green
}

Write-Host ""
Write-Host "=== Todos os servicos iniciados ===" -ForegroundColor Cyan
Write-Host "ComfyUI:   http://127.0.0.1:8188" -ForegroundColor Gray
Write-Host "Backend:   http://127.0.0.1:8000/docs" -ForegroundColor Gray
Write-Host "Frontend:  http://localhost:5173" -ForegroundColor Gray
Write-Host ""
Write-Host "Para parar todos: .\stop.ps1" -ForegroundColor Gray
