@echo off
title MicroPlastic Detector - AI-Powered Analysis
color 0A
echo ============================================
echo    MicroPlastic Detector - Starting...
echo ============================================
echo.

cd /d "%~dp0"

:: Activate virtual environment
if exist "venv\Scripts\activate.bat" (
    call venv\Scripts\activate.bat
    echo [OK] Virtual environment activated
) else (
    echo [WARN] No virtual environment found, using system Python
)

echo [INFO] Starting FastAPI server on http://127.0.0.1:8000
echo [INFO] Opening browser in 3 seconds...
echo.

:: Open browser after a short delay
start "" cmd /c "timeout /t 3 /nobreak >nul && start http://127.0.0.1:8000"

:: Start the server (this blocks until Ctrl+C)
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload

echo.
echo [INFO] Server stopped.
pause
