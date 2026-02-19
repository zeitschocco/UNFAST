@echo off
title Unifast Blockchain - Web Server

echo ╔═══════════════════════════════════════════════════════════╗
echo ║        UNIFAST BLOCKCHAIN - WEB SERVER                    ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.
echo Starting server...
echo.

cd /d "%~dp0"

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is not installed!
    echo.
    echo Please install Python from: https://www.python.org/downloads/
    echo.
    pause
    exit /b 1
)

echo ✅ Python found!
echo.
echo Server will start on: http://localhost:8080
echo.
echo Available pages:
echo   - http://localhost:8080/ (Main website)
echo   - http://localhost:8080/simple-test.html (Simple MetaMask test)
echo   - http://localhost:8080/add-token.html (Add UNF token)
echo   - http://localhost:8080/test-metamask.html (Full test page)
echo   - http://localhost:8080/dashboard.html (Staking dashboard)
echo.
echo ═══════════════════════════════════════════════════════════
echo.
echo ⚠️  IMPORTANT: DO NOT CLOSE THIS WINDOW!
echo     This window must stay open for the server to run.
echo.
echo Opening browser in 3 seconds...
timeout /t 3 /nobreak >nul

REM Open browser
start http://localhost:8080/add-token.html

echo.
echo ✅ Browser opened!
echo.
echo Server is running...
echo Press Ctrl+C to stop the server
echo ═══════════════════════════════════════════════════════════
echo.

REM Start server
python -m http.server 8080
