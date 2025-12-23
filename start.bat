@echo off
REM Script de inicio rápido para Windows

title Sistema de Autenticacion

echo.
echo ========================================
echo  Sistema de Autenticacion
echo ========================================
echo.

REM Verificar Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js no esta instalado
    echo Por favor instala Node.js desde https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js esta instalado
node -v
echo.

REM Instalar dependencias del backend
if not exist "backend\node_modules\" (
    echo [INFO] Instalando dependencias del backend...
    cd backend
    call npm install
    cd ..
    echo [OK] Dependencias del backend instaladas
    echo.
) else (
    echo [OK] Dependencias del backend ya instaladas
    echo.
)

REM Instalar dependencias del frontend
if not exist "frontend\node_modules\" (
    echo [INFO] Instalando dependencias del frontend...
    cd frontend
    call npm install
    cd ..
    echo [OK] Dependencias del frontend instaladas
    echo.
) else (
    echo [OK] Dependencias del frontend ya instaladas
    echo.
)

echo ========================================
echo  Iniciando servidores...
echo ========================================
echo.

REM Iniciar backend en nueva ventana
echo [INFO] Iniciando backend en puerto 5000...
start "Backend Server" cmd /k "cd backend && npm run dev"

REM Esperar 3 segundos
timeout /t 3 /nobreak >nul

REM Iniciar frontend en nueva ventana
echo [INFO] Iniciando frontend en puerto 3000...
start "Frontend App" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo  Servidores iniciados correctamente
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Credenciales de prueba:
echo   Email:    demo@example.com
echo   Password: password123
echo.
echo [INFO] Abre http://localhost:3000 en tu navegador
echo.
echo Presiona cualquier tecla para cerrar esta ventana...
echo (Los servidores seguiran corriendo en sus ventanas)
pause >nul