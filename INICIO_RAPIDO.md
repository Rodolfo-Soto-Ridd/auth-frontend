# 🚀 INICIO RÁPIDO - Sistema de Autenticación

## ✅ Instrucciones de Instalación y Ejecución en VS Code

### Paso 1: Abrir el proyecto en VS Code

1. Abre Visual Studio Code
2. File → Open Folder
3. Selecciona la carpeta `auth-system`

### Paso 2: Abrir Terminal Dividida

1. Presiona `Ctrl + `` (backtick) para abrir terminal
2. Haz clic en el botón "Split Terminal" (icono +▼)
3. Ahora tendrás dos terminales

### Paso 3: Instalar y Ejecutar

**Terminal 1 - BACKEND:**
```bash
cd backend
npm install
npm run dev
```

Espera a ver: ✅ Servidor corriendo en http://localhost:5000

**Terminal 2 - FRONTEND:**
```bash
cd frontend
npm install
npm start
```

El navegador se abrirá automáticamente en http://localhost:3000

### Paso 4: Probar el Sistema

**Credenciales de prueba:**
- Email: `demo@example.com`
- Password: `password123`

## 🎯 Probar "Recordar Sesión"

1. **Sin "Recordar Sesión":**
   - Login sin marcar la casilla
   - Cierra completamente el navegador
   - Reabre → tendrás que hacer login nuevamente ✅

2. **Con "Recordar Sesión":**
   - Login marcando "Recordar sesión"
   - Cierra completamente el navegador
   - Reabre → seguirás autenticado por 30 días ✅

## 📚 Documentación Completa

- **README.md** - Documentación principal del proyecto
- **VSCODE_SETUP.md** - Configuración detallada de VS Code
- **TESTING_GUIDE.md** - Guía completa de pruebas
- **ARCHITECTURE.md** - Explicación de la arquitectura

## 🔧 Scripts Alternativos

### Linux/Mac:
```bash
chmod +x start.sh
./start.sh
```

### Windows:
```bash
start.bat
```

## 📂 Estructura del Proyecto

```
auth-system/
├── backend/           → Servidor Node.js + Express + JWT
├── frontend/          → Aplicación React
├── README.md          → Documentación principal
├── VSCODE_SETUP.md    → Guía de VS Code
├── TESTING_GUIDE.md   → Guía de pruebas
├── ARCHITECTURE.md    → Explicación de arquitectura
├── start.sh          → Script de inicio (Linux/Mac)
└── start.bat         → Script de inicio (Windows)
```

## ✨ Características Implementadas

✅ Autenticación JWT (Access + Refresh Token)
✅ Renovación automática de tokens
✅ **Opción "Recordar Sesión" con persistencia de 30 días**
✅ Sincronización entre pestañas del navegador
✅ Rutas protegidas con redirección
✅ Context API con useReducer
✅ Manejo completo de errores y estados de carga
✅ Validación de formularios
✅ Cierre de sesión en todos los dispositivos

## 🐛 Solución de Problemas

### Puerto ocupado
```bash
# Ver qué usa el puerto 5000
lsof -i :5000
# Matar el proceso
kill -9 <PID>
```

### Reinstalar dependencias
```bash
rm -rf node_modules
npm install
```

### Backend no conecta con Frontend
Verifica que CORS esté habilitado en `backend/server.js`

## 📞 Soporte

Para más detalles, consulta:
- README.md (documentación completa)
- TESTING_GUIDE.md (cómo probar cada funcionalidad)
- ARCHITECTURE.md (explicación técnica detallada)

---

¡Disfruta del sistema! 🎉

**Ejercicio completado:** El sistema implementa "recordar sesión" que persiste la autenticación durante 30 días cuando el usuario activa esta opción, usando localStorage en lugar de sessionStorage.