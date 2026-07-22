@echo off
setlocal
cd /d "%~dp0"

title Portfolio Marka Struga

echo.
echo ==========================================
echo   PORTFOLIO - aktualizacja i uruchomienie
echo ==========================================
echo.

echo [1/3] Aktualizowanie listy plikow projektow...

powershell.exe ^
  -NoLogo ^
  -NoProfile ^
  -ExecutionPolicy Bypass ^
  -File "%~dp0UPDATE_PROJECT_FILES.ps1"

if errorlevel 1 (
    echo.
    echo BLAD: Nie udalo sie utworzyc listy plikow projektow.
    echo Serwer nie zostanie uruchomiony.
    echo.
    pause
    exit /b 1
)

echo [2/3] Lista plikow zostala zaktualizowana.
echo [3/3] Uruchamianie strony pod adresem:
echo.
echo     http://localhost:9999
echo.

start "" "http://localhost:9999"

where py >nul 2>nul
if not errorlevel 1 (
    py -m http.server 9999
    goto :end
)

where python >nul 2>nul
if not errorlevel 1 (
    python -m http.server 9999
    goto :end
)

echo.
echo BLAD: Nie znaleziono polecenia py ani python.
echo Zainstaluj Python albo uruchom serwer innym sposobem.
echo.
pause

:end
endlocal