# Guía de Testing y Verificación

## 🧪 Plan de Pruebas Completo

### 1. Pruebas de Autenticación Básica

#### Test 1.1: Registro de Usuario
**Objetivo:** Verificar que un nuevo usuario puede registrarse

**Pasos:**
1. Ir a `http://localhost:3000/register`
2. Completar el formulario:
   - Nombre: Test User
   - Usuario: testuser
   - Email: test@example.com
   - Contraseña: test1234
   - Confirmar contraseña: test1234
3. Hacer clic en "Registrarse"

**Resultado esperado:**
- ✅ Usuario creado exitosamente
- ✅ Redirección automática al dashboard
- ✅ Tokens almacenados en sessionStorage
- ✅ Información del usuario visible en el dashboard

#### Test 1.2: Login con Credenciales Correctas
**Objetivo:** Verificar que un usuario puede iniciar sesión

**Pasos:**
1. Si estás logueado, cerrar sesión primero
2. Ir a `http://localhost:3000/login`
3. Ingresar credenciales:
   - Email: demo@example.com
   - Contraseña: password123
4. Hacer clic en "Iniciar Sesión"

**Resultado esperado:**
- ✅ Login exitoso
- ✅ Redirección al dashboard
- ✅ Usuario visible en el dashboard

#### Test 1.3: Login con Credenciales Incorrectas
**Objetivo:** Verificar manejo de errores

**Pasos:**
1. Ir a `http://localhost:3000/login`
2. Ingresar credenciales incorrectas:
   - Email: wrong@example.com
   - Contraseña: wrongpass
3. Hacer clic en "Iniciar Sesión"

**Resultado esperado:**
- ✅ Mensaje de error: "Credenciales inválidas"
- ✅ No hay redirección
- ✅ Formulario permanece visible

---

### 2. Pruebas de "Recordar Sesión"

#### Test 2.1: Login SIN Recordar Sesión
**Objetivo:** Verificar que la sesión expira al cerrar el navegador

**Pasos:**
1. Ir a `http://localhost:3000/login`
2. Login con demo@example.com / password123
3. NO marcar "Recordar sesión"
4. Verificar dashboard carga correctamente
5. **Abrir DevTools → Application → Storage:**
   - sessionStorage debe contener: accessToken, refreshToken, user
   - localStorage debe contener: rememberMe: false
6. Cerrar completamente el navegador
7. Reabrir el navegador y ir a `http://localhost:3000`

**Resultado esperado:**
- ✅ Tokens en sessionStorage (no en localStorage)
- ✅ Al cerrar y reabrir: sesión NO persiste
- ✅ Usuario es redirigido al login

#### Test 2.2: Login CON Recordar Sesión
**Objetivo:** Verificar que la sesión persiste al cerrar el navegador

**Pasos:**
1. Ir a `http://localhost:3000/login`
2. Login con demo@example.com / password123
3. ✅ MARCAR "Recordar sesión"
4. Verificar dashboard carga correctamente
5. **Abrir DevTools → Application → Storage:**
   - localStorage debe contener: accessToken, refreshToken, user, rememberMe: true
   - sessionStorage debe estar vacío
6. Cerrar completamente el navegador
7. Reabrir el navegador y ir a `http://localhost:3000`

**Resultado esperado:**
- ✅ Tokens en localStorage
- ✅ Al cerrar y reabrir: sesión PERSISTE
- ✅ Usuario sigue autenticado
- ✅ Dashboard accesible sin login

#### Test 2.3: Verificación en Dashboard
**Objetivo:** Confirmar el estado de "recordar sesión"

**Pasos:**
1. Login con "recordar sesión" activado
2. En el dashboard, buscar sección "Estado de Sesión"
3. Verificar indicador de "Recordar Sesión"

**Resultado esperado:**
- ✅ Muestra: "Activo - La sesión persiste entre navegaciones"
- ✅ Icono de check (✓) visible

---

### 3. Pruebas de Renovación Automática de Tokens

#### Test 3.1: Renovación por Expiración
**Objetivo:** Verificar renovación automática cuando el token expira

**Nota:** El access token expira en 15 minutos por defecto

**Pasos (Método Rápido - Modificar config):**
1. Editar `backend/config.js`:
   ```javascript
   JWT_EXPIRES_IN: '30s', // Cambiar a 30 segundos
   ```
2. Reiniciar el servidor backend
3. Hacer login
4. Ir al dashboard
5. Esperar 35 segundos
6. Hacer clic en "Recargar" en "Datos Protegidos"
7. Observar en Network tab (F12) si hay llamada a `/api/auth/refresh`

**Resultado esperado:**
- ✅ Después de 30s, el access token expira
- ✅ Al hacer una petición, se renueva automáticamente
- ✅ La petición original se completa exitosamente
- ✅ Usuario NO es deslogueado

#### Test 3.2: Múltiples Peticiones Durante Renovación
**Objetivo:** Verificar cola de peticiones

**Pasos:**
1. Con token a punto de expirar
2. Hacer múltiples clics rápidos en "Recargar"
3. Observar Network tab

**Resultado esperado:**
- ✅ Solo una llamada a `/api/auth/refresh`
- ✅ Las demás peticiones esperan
- ✅ Todas las peticiones se completan exitosamente

---

### 4. Pruebas de Sincronización entre Pestañas

#### Test 4.1: Login en Múltiples Pestañas
**Objetivo:** Verificar sincronización de estado

**Pasos:**
1. Abrir dos pestañas de `http://localhost:3000`
2. En Pestaña 1: Hacer login
3. Observar Pestaña 2

**Resultado esperado:**
- ✅ Pestaña 2 se actualiza automáticamente
- ✅ Usuario aparece como autenticado en ambas

#### Test 4.2: Logout en Múltiples Pestañas
**Objetivo:** Verificar sincronización de logout

**Pasos:**
1. Con dos pestañas autenticadas
2. En Pestaña 1: Hacer logout
3. Observar Pestaña 2

**Resultado esperado:**
- ✅ Pestaña 2 cierra sesión automáticamente
- ✅ Ambas pestañas redirigen al login

#### Test 4.3: Verificar Storage Events
**Objetivo:** Comprobar eventos de storage

**Pasos:**
1. Abrir DevTools en ambas pestañas
2. En consola de Pestaña 2, ejecutar:
   ```javascript
   window.addEventListener('storage', (e) => {
     console.log('Storage event:', e.key, e.oldValue, e.newValue);
   });
   ```
3. En Pestaña 1, hacer login o logout
4. Observar consola de Pestaña 2

**Resultado esperado:**
- ✅ Eventos de storage se disparan
- ✅ Muestra cambios en tokens

---

### 5. Pruebas de Rutas Protegidas

#### Test 5.1: Acceso sin Autenticación
**Objetivo:** Verificar protección de rutas

**Pasos:**
1. Cerrar sesión si estás autenticado
2. Intentar acceder directamente a: `http://localhost:3000/dashboard`

**Resultado esperado:**
- ✅ Redirección automática a `/login`
- ✅ URL de retorno guardada
- ✅ Después del login, regresa al dashboard

#### Test 5.2: Preservar Ruta de Destino
**Objetivo:** Verificar que se preserva la ruta deseada

**Pasos:**
1. Sin estar autenticado
2. Ir a `http://localhost:3000/dashboard`
3. Es redirigido a login
4. Hacer login

**Resultado esperado:**
- ✅ Después del login, redirige a `/dashboard` (no a home)

---

### 6. Pruebas de Validación de Formularios

#### Test 6.1: Validación de Email
**Objetivo:** Verificar validación de formato

**Pasos:**
1. Ir a registro o login
2. Ingresar email inválido: "notanemail"
3. Intentar enviar formulario

**Resultado esperado:**
- ✅ Mensaje: "Email inválido"
- ✅ Campo marcado con error (borde rojo)
- ✅ No se envía el formulario

#### Test 6.2: Validación de Contraseña
**Objetivo:** Verificar longitud mínima

**Pasos:**
1. Ir a registro
2. Ingresar contraseña corta: "123"
3. Intentar enviar

**Resultado esperado:**
- ✅ Mensaje: "La contraseña debe tener al menos 6 caracteres"

#### Test 6.3: Confirmación de Contraseña
**Objetivo:** Verificar que las contraseñas coincidan

**Pasos:**
1. Ir a registro
2. Contraseña: "password123"
3. Confirmar: "password456"
4. Intentar enviar

**Resultado esperado:**
- ✅ Mensaje: "Las contraseñas no coinciden"

---

### 7. Pruebas de Logout

#### Test 7.1: Logout Individual
**Objetivo:** Cerrar sesión actual

**Pasos:**
1. Login en el navegador
2. Clic en "Cerrar Sesión"
3. Verificar storage

**Resultado esperado:**
- ✅ Tokens eliminados de storage
- ✅ Redirección a login
- ✅ No puede acceder a rutas protegidas

#### Test 7.2: Logout en Todos los Dispositivos
**Objetivo:** Invalidar todas las sesiones

**Pasos:**
1. Login en Chrome
2. Login en Firefox (o modo incógnito)
3. En Chrome, clic en "Cerrar todas las sesiones"
4. Verificar Firefox

**Resultado esperado:**
- ✅ Sesión de Chrome cerrada
- ✅ Sesión de Firefox invalidada
- ✅ Próxima petición en Firefox debe fallar

---

### 8. Pruebas de Estados de Carga y Error

#### Test 8.1: Loading States
**Objetivo:** Verificar indicadores de carga

**Pasos:**
1. Ir a login
2. Ingresar credenciales
3. Observar botón durante submit

**Resultado esperado:**
- ✅ Botón muestra "Iniciando sesión..."
- ✅ Botón deshabilitado durante loading
- ✅ No se puede hacer doble submit

#### Test 8.2: Manejo de Errores de Red
**Objetivo:** Verificar comportamiento sin backend

**Pasos:**
1. Detener el servidor backend (Ctrl+C)
2. Intentar hacer login
3. Observar mensaje de error

**Resultado esperado:**
- ✅ Mensaje de error apropiado
- ✅ No hay crash de la aplicación
- ✅ Formulario sigue funcional

---

## 📊 Checklist de Verificación

Marca cada ítem al completarlo:

### Autenticación Básica
- [ ] Registro funciona
- [ ] Login funciona
- [ ] Logout funciona
- [ ] Credenciales incorrectas manejan error

### Recordar Sesión
- [ ] Sin "recordar": usa sessionStorage
- [ ] Con "recordar": usa localStorage
- [ ] Sin "recordar": sesión expira al cerrar navegador
- [ ] Con "recordar": sesión persiste

### Renovación de Tokens
- [ ] Token se renueva automáticamente
- [ ] Múltiples peticiones se encolan
- [ ] Usuario no es deslogueado durante renovación

### Sincronización
- [ ] Login se sincroniza entre pestañas
- [ ] Logout se sincroniza entre pestañas
- [ ] Storage events funcionan correctamente

### Rutas Protegidas
- [ ] Rutas protegidas redirigen al login
- [ ] Ruta de destino se preserva
- [ ] Redirección después de login funciona

### Validación
- [ ] Email se valida correctamente
- [ ] Contraseña tiene longitud mínima
- [ ] Confirmación de contraseña funciona

### Estados y Errores
- [ ] Loading states funcionan
- [ ] Errores de red se manejan
- [ ] Mensajes de error son claros

---

## 🔧 Herramientas de Debugging

### Chrome DevTools

1. **Network Tab**
   - Ver peticiones HTTP
   - Verificar tokens en headers
   - Observar llamadas a /refresh

2. **Application Tab**
   - Inspeccionar localStorage
   - Inspeccionar sessionStorage
   - Ver cookies (si se usan)

3. **Console**
   - Ver logs del interceptor
   - Ejecutar código de prueba
   - Verificar eventos

### Comandos Útiles en Consola

```javascript
// Ver tokens actuales
console.log('Access Token:', localStorage.getItem('accessToken'));
console.log('Refresh Token:', localStorage.getItem('refreshToken'));

// Forzar logout (para testing)
localStorage.clear();
sessionStorage.clear();
window.location.reload();

// Verificar usuario
console.log('User:', JSON.parse(localStorage.getItem('user') || 'null'));

// Simular storage event
window.dispatchEvent(new Event('auth:logout'));
```

---

## 📝 Reporte de Bugs

Si encuentras algún bug, documenta:

1. **Descripción:** ¿Qué pasó?
2. **Pasos para reproducir:** ¿Cómo llegaste ahí?
3. **Resultado esperado:** ¿Qué debería pasar?
4. **Resultado actual:** ¿Qué pasó realmente?
5. **Screenshots:** Si es posible
6. **Console logs:** Errores en consola

---

¡Feliz testing! 🧪✨