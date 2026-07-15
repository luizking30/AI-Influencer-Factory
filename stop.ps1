Write-Host "=== AI Influencer Factory - Parando servicos ===" -ForegroundColor Cyan

# Parar ComfyUI
$comfy = Get-NetTCPConnection -LocalPort 8188 -ErrorAction SilentlyContinue
if ($comfy) {
    $proc = Get-Process -Id $comfy.OwningProcess -ErrorAction SilentlyContinue
    if ($proc -and $proc.Id -ne 0) {
        Stop-Process -Id $proc.Id -Force
        Write-Host "[OK] ComfyUI parado (PID $($proc.Id))" -ForegroundColor Green
    }
} else {
    Write-Host "[--] ComfyUI nao estava rodando" -ForegroundColor Gray
}

# Parar Backend
$backend = Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue
if ($backend) {
    $proc = Get-Process -Id $backend.OwningProcess -ErrorAction SilentlyContinue
    if ($proc -and $proc.Id -ne 0) {
        Stop-Process -Id $proc.Id -Force
        Write-Host "[OK] Backend parado (PID $($proc.Id))" -ForegroundColor Green
    }
} else {
    Write-Host "[--] Backend nao estava rodando" -ForegroundColor Gray
}

# Parar Frontend (node)
$frontend = Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue
if ($frontend) {
    $proc = Get-Process -Id $frontend.OwningProcess -ErrorAction SilentlyContinue
    if ($proc -and $proc.Id -ne 0) {
        Stop-Process -Id $proc.Id -Force
        Write-Host "[OK] Frontend parado (PID $($proc.Id))" -ForegroundColor Green
    }
} else {
    Write-Host "[--] Frontend nao estava rodando" -ForegroundColor Gray
}

Write-Host ""
Write-Host "=== Todos os servicos parados ===" -ForegroundColor Cyan
