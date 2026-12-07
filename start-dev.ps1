# Imagify Startup Script for PowerShell
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "   Launching Imagify - Full Stack AI Image Studio       " -ForegroundColor Magenta
Write-Host "========================================================" -ForegroundColor Cyan

$serverPath = Join-Path $PSScriptRoot "server"
$clientPath = Join-Path $PSScriptRoot "client"

Write-Host "Starting Express API Backend..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$serverPath'; npm run dev"

Write-Host "Starting React Frontend..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$clientPath'; npm run dev"

Write-Host ""
Write-Host "🚀 Backend running at:  http://localhost:5000" -ForegroundColor Green
Write-Host "🎨 Frontend running at: http://localhost:5173" -ForegroundColor Green
Write-Host "========================================================" -ForegroundColor Cyan
