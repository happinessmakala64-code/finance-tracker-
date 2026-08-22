@echo off
setlocal
title Finance Tracker - Malawi

cd /d "%~dp0"

echo ================================================
echo    Finance Tracker - Malawi
echo    Pay-to-own finance management system
echo ================================================
echo.

rem --- 1. Check whether Node.js is installed ---
where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or is not in your PATH.
    echo         Download and install it from https://nodejs.org and try again.
    echo.
    pause
    exit /b 1
)

rem --- 2. Check whether dependencies exist ---
if not exist "node_modules" (
    echo [SETUP] Dependencies not found. Running npm install ...
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed. Please check your internet connection.
        echo.
        pause
        exit /b 1
    )
) else (
    echo [OK] Dependencies are already installed.
)

echo.
echo [OK] Starting the Finance Tracker server ...
echo      Local address:  http://localhost:3000
echo      Stop the server with Ctrl+C
echo.

rem --- 4. Start the server (and open the browser after a short delay) ---
start "" cmd /c "timeout /t 2 >nul && start http://localhost:3000"

call npm start

endlocal
