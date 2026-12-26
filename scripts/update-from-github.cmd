@echo off
setlocal

rem Gets the latest code from GitHub (yoooiu/Vaishali) and merges it into
rem this project. Your local fixes stay on your local branch.

cd /d "%~dp0.."

where git >nul 2>nul
if errorlevel 1 (
  echo Git was not found. Install Git for Windows, then run this task again.
  exit /b 1
)

git config user.name >nul 2>nul || git config user.name "Vaishali Local"
git config user.email >nul 2>nul || git config user.email "local@vaishali.local"

echo Getting the latest code from GitHub...
git fetch origin main
if errorlevel 1 (
  echo Could not reach GitHub. Check your internet connection and try again.
  exit /b 1
)

git branch -D github-update >nul 2>nul
git subtree split --prefix=wanderly-nepal origin/main -b github-update >nul
if errorlevel 1 (
  echo Could not prepare the GitHub update. Try again.
  exit /b 1
)

git merge --no-edit github-update
if errorlevel 1 (
  echo.
  echo GitHub changed the same lines as your local fixes, so the merge stopped.
  echo Your files are safe. Ask Freebuff to fix the conflict, then try again.
  exit /b 1
)

git branch -D github-update >nul 2>nul
echo.
echo Latest code from GitHub is now in your project. Your local fixes are kept.
echo Next: run the task "Build site for Live Server" (Ctrl+Shift+B) to update dist and open-me.
exit /b 0
