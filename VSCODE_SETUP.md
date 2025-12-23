# Guía de Configuración en Visual Studio Code

## 📝 Pasos para Ejecutar el Proyecto en VS Code

### 1. Abrir el Proyecto

1. Abre Visual Studio Code
2. Ve a `File > Open Folder`
3. Selecciona la carpeta `auth-system`

### 2. Configurar Terminal Dividida

Para trabajar cómodamente con backend y frontend simultáneamente:

1. Abre la terminal integrada: `Ctrl + `` (backtick) o `View > Terminal`
2. Haz clic en el botón "Split Terminal" (icono de división)
3. Ahora tendrás dos terminales lado a lado

### 3. Instalar Dependencias

**Terminal 1 - Backend:**
```bash
cd backend
npm install
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
```

### 4. Iniciar los Servidores

**Terminal 1 - Backend:**
```bash
npm run dev
```

Deberías ver:
```
✅ Base de datos inicializada
👤 Usuario de prueba: demo@example.com / password123
🚀 Servidor corriendo en http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
npm start
```

El navegador se abrirá automáticamente en `http://localhost:3000`

### 5. Estructura de Carpetas en VS Code

```
auth-system/
├── 📁 backend/
│   ├── 📄 package.json
│   ├── 📄 config.js
│   ├── 📄 database.js
│   ├── 📄 server.js
│   ├── 📁 middleware/
│   ├── 📁 controllers/
│   └── 📁 routes/
│
├── 📁 frontend/
│   ├── 📄 package.json
│   ├── 📁 public/
│   └── 📁 src/
│       ├── 📄 App.js
│       ├── 📄 index.js
│       ├── 📁 config/
│       ├── 📁 context/
│       ├── 📁 services/
│       ├── 📁 utils/
│       ├── 📁 components/
│       └── 📁 pages/
│
└── 📄 README.md
```

## 🔧 Extensiones Recomendadas de VS Code

Instala estas extensiones para mejorar tu experiencia:

### Esenciales
1. **ES7+ React/Redux/React-Native snippets**
   - ID: `dsznajder.es7-react-js-snippets`
   - Snippets útiles para React

2. **ESLint**
   - ID: `dbaeumer.vscode-eslint`
   - Linter para JavaScript

3. **Prettier - Code formatter**
   - ID: `esbenp.prettier-vscode`
   - Formateador de código

### Útiles
4. **Auto Rename Tag**
   - ID: `formulahendry.auto-rename-tag`
   - Renombra tags HTML automáticamente

5. **Path Intellisense**
   - ID: `christian-kohler.path-intellisense`
   - Autocompletado de rutas

6. **npm Intellisense**
   - ID: `christian-kohler.npm-intellisense`
   - Autocompletado de módulos npm

## ⚙️ Configuración de VS Code

### settings.json

Crea o edita `.vscode/settings.json` en la raíz del proyecto:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "javascript.updateImportsOnFileMove.enabled": "always",
  "files.exclude": {
    "**/node_modules": true,
    "**/.git": true
  }
}
```

### launch.json (Debugging)

Crea `.vscode/launch.json` para debugging:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Backend Server",
      "program": "${workspaceFolder}/backend/server.js",
      "restart": true,
      "console": "integratedTerminal"
    },
    {
      "type": "chrome",
      "request": "launch",
      "name": "Frontend (Chrome)",
      "url": "http://localhost:3000",
      "webRoot": "${workspaceFolder}/frontend/src"
    }
  ]
}
```

## 🎯 Atajos de Teclado Útiles

### Generales
- `Ctrl + P` - Búsqueda rápida de archivos
- `Ctrl + Shift + P` - Paleta de comandos
- `Ctrl + B` - Mostrar/ocultar sidebar
- `Ctrl + `` - Mostrar/ocultar terminal

### Edición
- `Alt + Up/Down` - Mover línea arriba/abajo
- `Shift + Alt + Up/Down` - Copiar línea arriba/abajo
- `Ctrl + /` - Comentar/descomentar línea
- `Ctrl + D` - Seleccionar siguiente ocurrencia

### Navegación
- `Ctrl + Click` - Ir a definición
- `Alt + Left/Right` - Navegar hacia atrás/adelante
- `Ctrl + G` - Ir a línea

## 🐛 Debugging

### Backend

1. Coloca un breakpoint en cualquier archivo del backend (clic en el margen izquierdo)
2. Ve a la vista de Debug (`Ctrl + Shift + D`)
3. Selecciona "Backend Server"
4. Presiona F5 o haz clic en el botón verde

### Frontend

1. Coloca breakpoints en el código React
2. Selecciona "Frontend (Chrome)"
3. Presiona F5
4. Los breakpoints se activarán en Chrome

## 📊 Vista de Múltiples Archivos

### Split Editor

Para trabajar con backend y frontend simultáneamente:

1. Abre un archivo (ej: `backend/server.js`)
2. `Ctrl + \` para dividir el editor
3. En el nuevo panel, abre otro archivo (ej: `frontend/src/App.js`)

### Editor Groups

- Arrastra archivos a diferentes zonas del editor
- Configura layouts personalizados

## 🔍 Búsqueda y Navegación

### Buscar en Todo el Proyecto

1. `Ctrl + Shift + F` - Búsqueda global
2. Ingresa tu término de búsqueda
3. Usa regex si es necesario

### Ir a Símbolo

1. `Ctrl + Shift + O` - Buscar símbolos en archivo actual
2. `Ctrl + T` - Buscar símbolos en todo el workspace

## 📦 Scripts NPM desde VS Code

Puedes ejecutar scripts desde la terminal integrada:

### Backend
```bash
npm run dev    # Modo desarrollo con nodemon
npm start      # Modo producción
```

### Frontend
```bash
npm start      # Servidor de desarrollo
npm run build  # Build de producción
npm test       # Tests
```

## 🎨 Temas Recomendados

- **One Dark Pro** - Tema oscuro popular
- **Material Theme** - Colección de temas Material
- **Dracula Official** - Tema Dracula

## 💡 Tips Adicionales

### 1. Snippets Personalizados

Crea snippets en `File > Preferences > User Snippets`:

```json
{
  "React Component": {
    "prefix": "rfc",
    "body": [
      "import React from 'react';",
      "",
      "const ${1:ComponentName} = () => {",
      "  return (",
      "    <div>",
      "      $0",
      "    </div>",
      "  );",
      "};",
      "",
      "export default ${1:ComponentName};"
    ]
  }
}
```

### 2. Zen Mode

`Ctrl + K Z` para entrar en modo sin distracciones

### 3. Multi-cursor

`Alt + Click` para agregar múltiples cursores

### 4. Format Document

`Shift + Alt + F` para formatear el documento actual

## 🔄 Git Integration

VS Code tiene Git integrado:

1. `Ctrl + Shift + G` - Vista de control de código fuente
2. Haz commits desde la interfaz
3. Ve cambios inline en los archivos

## 📱 Live Server (Opcional)

Si quieres servir archivos estáticos:

1. Instala extensión "Live Server"
2. Clic derecho en `index.html`
3. "Open with Live Server"

---

¡Listo! Ahora estás preparado para desarrollar cómodamente en VS Code 🚀