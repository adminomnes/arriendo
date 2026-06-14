@echo off
echo ============================================
echo Instalacion - Sistema Arriendo Departamento
echo ============================================
echo.

echo 1. Instalando dependencias del backend...
cd /d "%~dp0..\backend"
call npm install
if %errorlevel% neq 0 (
    echo Error instalando backend
    pause
    exit /b 1
)

echo.
echo 2. Instalando dependencias del frontend...
cd /d "%~dp0..\frontend"
call npm install
if %errorlevel% neq 0 (
    echo Error instalando frontend
    pause
    exit /b 1
)

echo.
echo 3. Configuracion completada.
echo.
echo Para inicializar la base de datos:
echo   1) Asegurate de tener PostgreSQL corriendo
echo   2) Crea la base de datos: arriendo_db
echo   3) Configura backend\.env con tus credenciales
echo   4) Ejecuta: cd backend ^&^& npm run db:init
echo.
echo Para iniciar el servidor:
echo   Terminal 1: cd backend ^&^& npm run dev
echo   Terminal 2: cd frontend ^&^& npm run dev
echo.
echo Usuario admin por defecto:
echo   Email: admin@departamento.cl
echo   Password: admin123
echo.
pause
