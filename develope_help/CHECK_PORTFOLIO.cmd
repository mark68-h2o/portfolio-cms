@echo off
setlocal
cd /d "%~dp0"
title Portfolio 1.0 RC2 - kontrola
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0CHECK_PORTFOLIO.ps1"
set "RESULT=%ERRORLEVEL%"
echo.
if "%RESULT%"=="0" (
  echo KONTROLA ZAKONCZONA: nie wykryto brakujacych plikow.
) else (
  echo KONTROLA ZAKONCZONA: wykryto brakujace pliki. Zobacz raport.
)
echo Raport: "%~dp0PORTFOLIO_CHECK_REPORT.txt"
echo.
pause
exit /b %RESULT%
