@echo off
echo ============================================================
echo   AI-POWERED SALES FORECASTING DASHBOARD
echo ============================================================
echo.
echo Step 1: Installing Python dependencies...
pip install -r requirements.txt
echo.
echo Step 2: Starting Flask backend server (port 5000)...
start cmd /k "python app.py"
echo.
echo Step 3: Starting frontend server (port 8080)...
start cmd /k "python server.py"
echo.
echo Waiting for servers to start...
timeout /t 5 /nobreak >nul
echo.
echo ============================================================
echo   DASHBOARD READY!
echo ============================================================
echo.
echo Backend API: http://localhost:5000
echo Frontend UI: http://localhost:8080
echo.
echo The dashboard should open automatically in your browser.
echo If not, manually visit: http://localhost:8080
echo.
echo Press any key to exit...
pause >nul
