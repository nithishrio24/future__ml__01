@echo off
title AI Sales Forecasting Dashboard
color 0E

echo.
echo ╔══════════════════════════════════════════════════════════╗
echo ║         AI SALES FORECASTING DASHBOARD                   ║
echo ╚══════════════════════════════════════════════════════════╝
echo.
echo Checking for Python dependencies...
pip install flask flask-cors --quiet >nul 2>&1

echo Starting servers...
echo.
echo Backend (Flask API): Starting on port 5000
start "Backend Server" cmd /c "python app.py"
timeout /t 2 /nobreak >nul

echo Frontend (Dashboard): Starting on port 8080  
start "Frontend Server" cmd /c "python server.py"

timeout /t 3 /nobreak >nul

echo.
echo ✓ Both servers are starting!
echo.
echo Opening dashboard in your browser...
start http://localhost:8080

echo.
echo ========================================
echo   Dashboard is opening now!
echo   URL: http://localhost:8080
echo ========================================
echo.
echo Keep these windows open to keep the servers running.
echo Close them when you're done.
echo.
echo Press any key to exit this launcher (servers will keep running)...
pause >nul
