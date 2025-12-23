# Guía Explicativa de la Implementación

## 📚 Conceptos Clave Implementados

### 1. Context API con useReducer

#### ¿Por qué useReducer en lugar de useState?

**useState** es ideal para estados simples, pero cuando tienes:
- Múltiples estados relacionados
- Lógica compleja de actualización
- Diferentes tipos de acciones

**useReducer** es más apropiado porque:
- Centraliza la lógica de estado
- Hace las transiciones de estado predecibles
- Facilita el debugging
- Escala mejor en aplicaciones grandes

#### Estructura del Reducer

```javascript
// Estado inicial
const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  isInitialized: false,
};

// Reducer - función pura que toma estado y acción
const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, isLoading: true, error: null };
    case 'LOGIN_SUCCESS':
      return { 
        ...state, 
        user: action.payload.user,
        isAuthenticated: true,
        isLoading: false 
      };
    // ... más casos
  }
};
```

**Ventajas:**
- Estado predecible
- Fácil de testear
- Historial de cambios claro
- Compatible con Redux DevTools

---

### 2. Sistema de Tokens JWT

#### Access Token vs Refresh Token

**Access Token:**
- Vida corta (15 minutos)
- Se envía en cada petición
- Contiene información del usuario
- Si se compromete, expira rápido

**Refresh Token:**
- Vida larga (7-30 días)
- Solo se usa para obtener nuevos access tokens
- No se envía en peticiones normales
- Más seguro almacenarlo

#### Flujo de Autenticación

```
1. Usuario hace login
   ↓
2. Backend genera Access Token + Refresh Token
   ↓
3. Frontend guarda ambos tokens
   ↓
4. Peticiones usan Access Token
   ↓
5. Access Token expira (401)
   ↓
6. Frontend usa Refresh Token para obtener nuevo Access Token
   ↓
7. Reintenta petición original con nuevo token
```

#### ¿Por qué este diseño?

- **Seguridad:** Si un access token es interceptado, expira rápido
- **UX:** Usuario no tiene que hacer login cada 15 minutos
- **Control:** Backend puede invalidar refresh tokens específicos

---

### 3. Interceptores de Axios

#### ¿Qué son los interceptores?

Middleware que intercepta peticiones/respuestas antes de que lleguen a tu código.

#### Request Interceptor

```javascript
api.interceptors.request.use((config) => {
  const token = storageManager.getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

**Beneficio:** No tienes que agregar el token manualmente en cada petición.

#### Response Interceptor

```javascript
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Renovar token automáticamente
      const newToken = await refreshAccessToken();
      // Reintentar petición original
      return api(originalRequest);
    }
  }
);
```

**Beneficio:** Renovación transparente de tokens sin que el usuario lo note.

---

### 4. Sistema "Recordar Sesión"

#### El Problema

- **localStorage:** Persiste entre sesiones (quieres esto con "recordar")
- **sessionStorage:** Se borra al cerrar navegador (quieres esto sin "recordar")

#### La Solución: Storage Manager

Clase que cambia dinámicamente entre storages:

```javascript
class StorageManager {
  getStorage() {
    const rememberMe = localStorage.getItem('rememberMe') === 'true';
    return rememberMe ? localStorage : sessionStorage;
  }
  
  setTokens(accessToken, refreshToken, rememberMe) {
    localStorage.setItem('rememberMe', rememberMe.toString());
    this.updateStorage(); // Cambia el storage activo
    this.storage.setItem('accessToken', accessToken);
  }
}
```

**Beneficios:**
- Una sola API para ambos storages
- Cambio transparente según preferencia
- Fácil de mantener

#### Flujo Completo

```
Usuario marca "Recordar sesión"
   ↓
Backend genera refresh token con expiración de 30 días
   ↓
Frontend guarda tokens en localStorage
   ↓
Usuario cierra navegador
   ↓
Usuario reabre navegador
   ↓
App detecta tokens en localStorage
   ↓
Valida tokens con backend
   ↓
Usuario sigue autenticado ✓
```

---

### 5. Sincronización entre Pestañas

#### El Problema

Usuario abre 3 pestañas:
- Pestaña 1: Hace login
- Pestaña 2 y 3: No saben que hay login

#### La Solución: Storage Events

El browser dispara eventos cuando un tab modifica localStorage:

```javascript
window.addEventListener('storage', (e) => {
  if (e.key === 'accessToken') {
    if (!e.newValue) {
      // Token eliminado → Logout
      dispatch({ type: 'LOGOUT' });
    } else {
      // Token actualizado → Actualizar estado
      dispatch({ type: 'SET_USER', payload: { user } });
    }
  }
});
```

**Importante:** Solo funciona con localStorage (no sessionStorage)

#### Flujo de Sincronización

```
Pestaña 1: localStorage.setItem('accessToken', token)
   ↓
Browser dispara storage event
   ↓
Pestaña 2 y 3 reciben el evento
   ↓
Actualizan su estado de autenticación
   ↓
Todas las pestañas sincronizadas ✓
```

---

### 6. Protected Routes

#### El Problema

```javascript
// Sin protección - ¡Cualquiera puede acceder!
<Route path="/dashboard" element={<Dashboard />} />
```

#### La Solución: Componente Wrapper

```javascript
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isInitialized } = useAuth();
  const location = useLocation();

  if (!isInitialized) {
    return <Loading />; // Mientras verifica autenticación
  }

  if (!isAuthenticated) {
    // Guardar ruta deseada para redireccionar después del login
    return <Navigate to="/login" state={{ from: location }} />;
  }

  return children; // Usuario autenticado, mostrar contenido
};
```

#### Uso

```javascript
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

**Flujo:**
1. Usuario intenta acceder a `/dashboard`
2. ProtectedRoute verifica autenticación
3. Si no está autenticado: redirige a `/login` guardando `/dashboard`
4. Usuario hace login
5. Automáticamente redirige a `/dashboard`

---

### 7. Manejo de Cola de Peticiones

#### El Problema

Durante renovación de token, múltiples peticiones simultáneas:

```
Petición A → 401 → Renovar token
Petición B → 401 → ¿Renovar otra vez? ❌
Petición C → 401 → ¿Y otra vez? ❌
```

#### La Solución: Cola de Peticiones

```javascript
let isRefreshing = false;
let failedQueue = [];

if (isRefreshing) {
  // Ya se está renovando, agregar a cola
  return new Promise((resolve, reject) => {
    failedQueue.push({ resolve, reject });
  });
}

isRefreshing = true;
const newToken = await refreshToken();
isRefreshing = false;

// Procesar todas las peticiones en cola
failedQueue.forEach(prom => prom.resolve(newToken));
failedQueue = [];
```

**Resultado:**
- Solo una llamada a `/refresh`
- Todas las peticiones esperan
- Todas se reintentan con el nuevo token

---

### 8. Estados de Carga y Error

#### Por qué son importantes

**Mala UX:**
```javascript
// Sin loading state
<button onClick={handleLogin}>Login</button>
// Usuario hace clic múltiples veces → múltiples peticiones
```

**Buena UX:**
```javascript
<button onClick={handleLogin} disabled={isLoading}>
  {isLoading ? 'Iniciando sesión...' : 'Login'}
</button>
```

#### Implementación en Context

```javascript
const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, isLoading: true, error: null };
    case 'LOGIN_SUCCESS':
      return { ...state, isLoading: false, user: action.payload };
    case 'LOGIN_ERROR':
      return { ...state, isLoading: false, error: action.payload };
  }
};
```

**Beneficios:**
- Feedback visual al usuario
- Previene doble submit
- Manejo claro de errores

---

## 🔐 Consideraciones de Seguridad

### 1. Nunca Almacenar Datos Sensibles

❌ **MAL:**
```javascript
localStorage.setItem('password', password);
```

✅ **BIEN:**
```javascript
// Solo tokens (que expiran) y datos públicos del usuario
localStorage.setItem('accessToken', token);
localStorage.setItem('user', JSON.stringify({ id, email, name }));
```

### 2. HTTPS en Producción

Los tokens en localStorage son vulnerables a XSS. En producción:
- Usa HTTPS siempre
- Configura CSP (Content Security Policy)
- Considera httpOnly cookies para tokens

### 3. Validación en Backend

Frontend valida para UX, pero **siempre valida en backend**:

```javascript
// Backend debe verificar CADA petición
const token = req.headers.authorization?.split(' ')[1];
if (!token) return res.status(401).json({ error: 'No token' });

jwt.verify(token, SECRET);
```

### 4. Rate Limiting

Implementa límites de intentos de login:

```javascript
// Después de 5 intentos fallidos, bloquear por 15 minutos
```

---

## 🎯 Mejores Prácticas Implementadas

### 1. Separación de Concerns

- **Context:** Solo lógica de estado
- **Services:** Solo llamadas a API
- **Components:** Solo UI
- **Utils:** Funciones auxiliares

### 2. Código Reutilizable

```javascript
// Hook personalizado
const useAuth = () => useContext(AuthContext);

// Uso en cualquier componente
const { user, login, logout } = useAuth();
```

### 3. Manejo Consistente de Errores

```javascript
try {
  const result = await api.post('/endpoint');
  return { success: true, data: result.data };
} catch (error) {
  return { 
    success: false, 
    error: error.response?.data?.error || 'Error genérico' 
  };
}
```

### 4. TypeScript-Ready

Aunque usamos JavaScript, la estructura es fácil de migrar a TypeScript:

```typescript
interface User {
  id: string;
  email: string;
  username: string;
  name: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
```

---

## 🚀 Optimizaciones Adicionales

### 1. Lazy Loading de Rutas

```javascript
const Dashboard = lazy(() => import('./pages/Dashboard'));

<Suspense fallback={<Loading />}>
  <Dashboard />
</Suspense>
```

### 2. Memorización

```javascript
const login = useCallback(async (email, password) => {
  // ...
}, []);

// Evita recrear la función en cada render
```

### 3. Debouncing de Validación

```javascript
const debouncedValidate = useMemo(
  () => debounce((value) => validateEmail(value), 300),
  []
);
```

---

## 📊 Arquitectura General

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                            │
├─────────────────────────────────────────────────────────────┤
│  Components (UI)                                            │
│     ↕                                                        │
│  AuthContext (Estado Global)                                │
│     ↕                                                        │
│  API Service (Interceptores)                                │
│     ↕                                                        │
│  Storage Manager (localStorage/sessionStorage)              │
└─────────────────────────────────────────────────────────────┘
                           ↕ HTTP
┌─────────────────────────────────────────────────────────────┐
│                         Backend                             │
├─────────────────────────────────────────────────────────────┤
│  Routes (Definición de endpoints)                           │
│     ↕                                                        │
│  Controllers (Lógica de negocio)                            │
│     ↕                                                        │
│  Middleware (Autenticación)                                 │
│     ↕                                                        │
│  Database (Almacenamiento)                                  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎓 Conclusión

Este sistema implementa patrones de la industria para:
- ✅ Autenticación segura con JWT
- ✅ Gestión eficiente de estado
- ✅ Experiencia de usuario fluida
- ✅ Código mantenible y escalable

Es una base sólida para cualquier aplicación React que requiera autenticación.

---

¿Preguntas? Revisa el código, está ampliamente comentado. 📖