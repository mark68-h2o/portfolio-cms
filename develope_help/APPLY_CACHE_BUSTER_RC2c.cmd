@echo off
chcp 65001 >nul
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0APPLY_CACHE_BUSTER_RC2c.ps1"
echo.
pause
