@echo off
REM NATHAN AI - QUICK START BATCH FILE (Windows)
REM Run this file to start your development environment

echo.
echo ============================================
echo  NATHAN AI v3.0 - Quick Start (Windows)
echo ============================================
echo.

REM Check if files exist
echo Checking files...
if not exist "index.html" (
    echo ERROR: index.html not found!
    pause
    exit /b 1
)
if not exist "nathan_database.js" (
    echo ERROR: nathan_database.js not found!
    pause
    exit /b 1
)
if not exist "nathan_search.js" (
    echo ERROR: nathan_search.js not found!
    pause
    exit /b 1
)
if not exist "nathan_brain.js" (
    echo ERROR: nathan_brain.js not found!
    pause
    exit /b 1
)
if not exist "nathan_sender.js" (
    echo ERROR: nathan_sender.js not found!
    pause
    exit /b 1
)

echo.
echo All files found!
echo.
echo Starting local server...
echo.

REM Try Python (most reliable on Windows)
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Using Python HTTP Server
    echo.
    echo Access at: http://localhost:8000
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    python -m http.server 8000
    pause
    exit /b 0
)

REM Try Python3
where python3 >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Using Python3 HTTP Server
    echo.
    echo Access at: http://localhost:8000
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    python3 -m http.server 8000
    pause
    exit /b 0
)

REM Try Node.js http-server
where http-server >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Using Node.js http-server
    echo.
    echo Access at: http://localhost:8080
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    http-server
    pause
    exit /b 0
)

REM If nothing found, show instructions
echo.
echo ERROR: No suitable server found!
echo.
echo Please install one of these options:
echo.
echo Option 1: Python (recommended)
echo   - Download from https://python.org
echo   - Then run: python -m http.server 8000
echo.
echo Option 2: Node.js
echo   - Download from https://nodejs.org
echo   - Then run: npm install -g http-server
echo   - Then run: http-server
echo.
echo Option 3: VS Code
echo   - Install "Live Server" extension
echo   - Right-click index.html -> "Open with Live Server"
echo.

pause
