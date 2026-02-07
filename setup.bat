@echo off
REM ========================================
REM Setup Script for Phishing Detection System
REM ========================================

echo.
echo 🔐 Phishing Detection System - Setup
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ ERROR: Python is not installed or not in PATH
    echo Please install Python from https://www.python.org/
    pause
    exit /b 1
)

echo ✅ Python found

REM Navigate to backend directory
cd /d "backend"

echo.
echo 📦 Installing Python dependencies...
echo.

REM Install requirements
pip install -r requirements.txt

if %errorlevel% neq 0 (
    echo ❌ ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo ✅ Setup complete!
echo.
echo 🚀 To start the application:
echo.
echo 1. Start Flask server:
echo    python app.py
echo.
echo 2. Open browser to:
echo    http://localhost:5000/
echo    (or file://path/to/frontend/index.html)
echo.
pause
