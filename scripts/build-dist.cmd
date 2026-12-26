@echo off
setlocal

rem Rebuild the site into "dist" for Live Server, and refresh the
rem double-click copy in "open-me".
rem Works with Bun on PATH, the Freebuff Bun, or Node.js on PATH.

set "BUN="
where bun >nul 2>nul && set "BUN=bun"
if not defined BUN if defined FREEBUFF_BUN set "BUN=%FREEBUFF_BUN%"
if not defined BUN if exist "%LOCALAPPDATA%\Programs\@codebufffreebuff-desktop\resources\bun\bun.exe" set "BUN=%LOCALAPPDATA%\Programs\@codebufffreebuff-desktop\resources\bun\bun.exe"

cd /d "%~dp0.."

if defined BUN (
  "%BUN%" scripts/build-site.mjs %*
  exit /b %errorlevel%
)

where node >nul 2>nul
if not errorlevel 1 (
  node scripts/build-site.mjs %*
  exit /b %errorlevel%
)

echo.
echo Bun or Node.js was not found on this computer.
echo Install Node.js from https://nodejs.org, then run this task again.
exit /b 1
