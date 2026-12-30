@echo off
rem Double-click to see the site on this computer. Close the window to stop it.
cd /d "%~dp0"
set "PATH=%~dp0..\Rigonix3D Docs Tools\node;%PATH%"
if not exist node_modules call npm install
call npm run dev -- --open
pause
