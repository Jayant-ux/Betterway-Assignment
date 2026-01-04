@echo off
echo ========================================
echo Betterway SDE Assignment - App Launcher
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed or not in PATH
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo.
    echo After installation:
    echo 1. Close this window
    echo 2. Restart your terminal/computer
    echo 3. Run this script again
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js found!
node --version
npm --version
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    echo This may take a few minutes...
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Failed to install dependencies
        pause
        exit /b 1
    )
    echo.
    echo [OK] Dependencies installed!
    echo.
) else (
    echo [INFO] Dependencies already installed
    echo.
)

echo [INFO] Starting development server...
echo The app will open at: http://localhost:5173
echo Press Ctrl+C to stop the server
echo.
call npm run dev

pause

