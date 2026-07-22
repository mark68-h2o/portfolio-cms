@echo off
cd /d "%~dp0"
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0INSTALL_PDFJS.ps1"
if errorlevel 1 (
  echo.
  echo BLAD: Nie udalo sie pobrac PDF.js.
  pause
  exit /b 1
)
pause
