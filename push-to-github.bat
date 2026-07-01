@echo off
title Push Opulence to GitHub
cd /d "%~dp0"

rem Make sure git + node are reachable even in a fresh terminal.
set "PATH=C:\Program Files\Git\cmd;C:\Program Files\nodejs;%PATH%"

echo ================================================
echo   Pushing Opulence Web Solutions to GitHub
echo   Repo: https://github.com/aadb-stack/opulence
echo ================================================
echo.
echo If a browser window opens asking you to sign in to
echo GitHub, approve it. This only happens the first time.
echo.

rem Make sure the remote points at the right repo (safe to re-run).
git remote remove origin 1>nul 2>nul
git remote add origin https://github.com/aadb-stack/opulence.git

git add -A
git commit -m "Update site" 1>nul 2>nul

git push -u origin main

echo.
if %errorlevel%==0 (
  echo ------------------------------------------------
  echo   SUCCESS! Code pushed.
  echo   Next: on GitHub go to
  echo   Settings ^> Pages ^> Source ^> GitHub Actions
  echo   Then watch the Actions tab. Your site will be at:
  echo   https://aadb-stack.github.io/opulence/
  echo ------------------------------------------------
) else (
  echo ------------------------------------------------
  echo   Push did not complete. Read the message above.
  echo   Most common fix: sign in when the browser opens.
  echo ------------------------------------------------
)
echo.
pause
