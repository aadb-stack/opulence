@echo off
title Opulence Web Solutions - Production Preview
cd /d "%~dp0"

rem Ensure Node.js is on PATH even in a fresh terminal.
set "PATH=C:\Program Files\nodejs;%PATH%"

echo Building production bundle...
call npm run build
echo.
echo Starting preview server (opens your browser)...
call npm run preview -- --open

echo.
pause
