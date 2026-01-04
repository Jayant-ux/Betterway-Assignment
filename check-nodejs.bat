@echo off
echo Checking for Node.js installation...
echo.

where node >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [SUCCESS] Node.js is installed!
    echo.
    node --version
    npm --version
    echo.
    echo You can now run the app using: npm run dev
) else (
    echo [ERROR] Node.js is NOT installed or not in PATH
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo.
    echo After installation, restart your terminal and try again.
)

echo.
pause

