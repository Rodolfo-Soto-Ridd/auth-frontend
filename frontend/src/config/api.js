// src/config/api.js - Configuración de la API
export const API_BASE_URL = 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  REGISTER: `${API_BASE_URL}/auth/register`,
  LOGIN: `${API_BASE_URL}/auth/login`,
  LOGOUT: `${API_BASE_URL}/auth/logout`,
  LOGOUT_ALL: `${API_BASE_URL}/auth/logout-all`,
  REFRESH: `${API_BASE_URL}/auth/refresh`,
  ME: `${API_BASE_URL}/auth/me`,
  PROTECTED: `${API_BASE_URL}/protected`
};