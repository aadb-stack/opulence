@echo off
title Opulence Web Solutions - Dev Server
cd /d "%~dp0"

rem Ensure Node.js is on PATH even in a fresh terminal (installed this session).
set "PATH=C:\Program Files\nodejs;%PATH%"

echo ============================================
echo   Opulence Web Solutions - starting dev...
echo ============================================
echo.

if not exist "node_modules" (
  echo Installing dependencies for the first time...
  call npm install --no-audit --no-fund
  echo.
)

echo Launching Vite. Your browser will open automatically.
echo Local URL: http://localhost:5173/
echo Press Ctrl+C in this window to stop the server.
echo.

call npm run dev -- --open

echo.
echo Dev server stopped.
pause
