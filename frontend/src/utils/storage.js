// src/utils/storage.js - Utilidades de almacenamiento
const TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';
const REMEMBER_ME_KEY = 'rememberMe';
const USER_KEY = 'user';

/**
 * Storage Manager: Maneja el almacenamiento de tokens
 * Usa localStorage si "recordar sesión" está activo
 * Usa sessionStorage si no
 */
class StorageManager {
  constructor() {
    this.storage = this.getStorage();
  }

  getStorage() {
    const rememberMe = localStorage.getItem(REMEMBER_ME_KEY) === 'true';
    return rememberMe ? localStorage : sessionStorage;
  }

  updateStorage() {
    this.storage = this.getStorage();
  }

  // Tokens
  setTokens(accessToken, refreshToken, rememberMe = false) {
    // Guardar preferencia de "recordar sesión" en localStorage
    localStorage.setItem(REMEMBER_ME_KEY, rememberMe.toString());
    
    // Actualizar storage según la preferencia
    this.updateStorage();
    
    // Guardar tokens
    this.storage.setItem(TOKEN_KEY, accessToken);
    this.storage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  }

  getAccessToken() {
    this.updateStorage();
    return this.storage.getItem(TOKEN_KEY);
  }

  getRefreshToken() {
    this.updateStorage();
    return this.storage.getItem(REFRESH_TOKEN_KEY);
  }

  setAccessToken(token) {
    this.updateStorage();
    this.storage.setItem(TOKEN_KEY, token);
  }

  removeTokens() {
    // Limpiar de ambos storages
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(REMEMBER_ME_KEY);
    localStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(REFRESH_TOKEN_KEY);
    sessionStorage.removeItem(USER_KEY);
  }

  // Usuario
  setUser(user) {
    this.updateStorage();
    this.storage.setItem(USER_KEY, JSON.stringify(user));
  }

  getUser() {
    this.updateStorage();
    const userStr = this.storage.getItem(USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  }

  removeUser() {
    localStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(USER_KEY);
  }

  // Remember Me
  getRememberMe() {
    return localStorage.getItem(REMEMBER_ME_KEY) === 'true';
  }

  // Limpiar todo
  clearAll() {
    this.removeTokens();
    this.removeUser();
  }
}

// Exportar instancia singleton
const storageManager = new StorageManager();
export default storageManager;