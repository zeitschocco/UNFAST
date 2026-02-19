@echo off
REM Unifast Blockchain Website - Local Server
REM This script starts a local web server for the website

echo ╔═══════════════════════════════════════════════════════════╗
echo ║     UNIFAST BLOCKCHAIN - WEBSITE LOCAL SERVER            ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

cd /d "%~dp0"

echo Checking for Python...
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo ✅ Python found!
    echo.
    echo Starting server on http://localhost:8080
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    echo Opening browser in 3 seconds...
    timeout /t 3 /nobreak >nul
    start http://localhost:8080
    echo.
    python -m http.server 8080
    goto :end
)

echo ❌ Python not found
echo.
echo Alternative options:
echo.
echo 1. Install Python from https://python.org
echo 2. Use Node.js http-server:
echo    npx http-server -p 8080
echo.
echo 3. Use VS Code Live Server extension
echo.
pause

:end
