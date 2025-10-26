@echo off
title AI Sales Forecasting Dashboard
color 0B

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║   AI-POWERED SALES FORECASTING DASHBOARD - SIMPLE MODE   ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.
echo This will:
echo   1. Install Python dependencies (if needed)
echo   2. Start the backend server
echo   3. Open the dashboard in your browser
echo.
echo Press Ctrl+C at any time to stop
echo.
pause

echo.
echo [1/3] Installing dependencies...
pip install -r requirements.txt --quiet

echo.
echo [2/3] Starting backend server...
start /min "Flask Backend" cmd /c "python app.py"

echo.
echo [3/3] Waiting for server to start...
timeout /t 4 /nobreak >nul

echo.
echo Opening dashboard...
start http://localhost:8080

echo.
echo ========================================
echo   Opening Python HTTP server...
echo   Dashboard URL: http://localhost:8080
echo ========================================
echo.
echo Starting frontend server...
python server.py

pause
