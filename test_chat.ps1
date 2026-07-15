$body = '{"character_id": 1, "message": "na praia"}'
try {
    $r = Invoke-WebRequest -Uri 'http://127.0.0.1:8000/chat/' -Method Post -Body $body -ContentType 'application/json' -TimeoutSec 300
    Write-Host "Status: $($r.StatusCode)"
    Write-Host "Response: $($r.Content)"
} catch {
    Write-Host "Erro: $($_.Exception.Message)"
}
