@echo off
rem Uploads pixelbuild.ch. The real work is in scripts\deploy.mjs (also works on Mac: node scripts/deploy.mjs).
cd /d "%~dp0"
node scripts\deploy.mjs %*
pause
