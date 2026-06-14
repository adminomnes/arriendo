@echo off
echo Iniciando Sistema de Arriendo...
echo.

echo Iniciando backend...
start "Backend" cmd /c "cd /d "%~dp0..\backend" && npm run dev"

echo Iniciando frontend...
start "Frontend" cmd /c "cd /d "%~dp0..\frontend" && npm run dev"

echo.
echo Backend: http://localhost:4000
echo Frontend: http://localhost:5173
echo Admin: http://localhost:5173/admin/login
echo.
