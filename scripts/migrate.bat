@echo off
echo Ejecutando migracion de base de datos...
cd /d "%~dp0..\backend"
npm run db:init && node src/config/run-migrate.js
echo Migracion completada.
pause
