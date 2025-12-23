// src/context/AuthContext.js - Context de autenticación con useReducer
import React, { createContext, useReducer, useContext, useEffect, useCallback } from 'react';
import api from '../services/api';
import { API_ENDPOINTS } from '../config/api';
import storageManager from '../utils/storage';

// Estados posibles
const AuthContext = createContext();

// Tipos de acciones
const AUTH_ACTIONS = {
  LOGIN_START: 'LOGIN_START',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGIN_ERROR: 'LOGIN_ERROR',
  REGISTER_START: 'REGISTER_START',
  REGISTER_SUCCESS: 'REGISTER_SUCCESS',
  REGISTER_ERROR: 'REGISTER_ERROR',
  LOGOUT: 'LOGOUT',
  RESTORE_SESSION: 'RESTORE_SESSION',
  SET_USER: 'SET_USER',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

// Estado inicial
const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  isInitialized: false,
};

// Reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN_START:
    case AUTH_ACTIONS.REGISTER_START:
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case AUTH_ACTIONS.LOGIN_SUCCESS:
    case AUTH_ACTIONS.REGISTER_SUCCESS:
      return {
        ...state,
        user: action.payload.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
        isInitialized: true,
      };

    case AUTH_ACTIONS.LOGIN_ERROR:
    case AUTH_ACTIONS.REGISTER_ERROR:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload.error,
        isInitialized: true,
      };

    case AUTH_ACTIONS.LOGOUT:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
        isInitialized: true,
      };

    case AUTH_ACTIONS.RESTORE_SESSION:
      return {
        ...state,
        user: action.payload.user,
        isAuthenticated: action.payload.user !== null,
        isInitialized: true,
      };

    case AUTH_ACTIONS.SET_USER:
      return {
        ...state,
        user: action.payload.user,
        isAuthenticated: true,
      };

    case AUTH_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
};

// Provider
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Restaurar sesión al cargar la aplicación
  useEffect(() => {
    const restoreSession = async () => {
      const accessToken = storageManager.getAccessToken();
      const storedUser = storageManager.getUser();

      if (accessToken && storedUser) {
        try {
          // Verificar que el token siga siendo válido
          const response = await api.get(API_ENDPOINTS.ME);
          dispatch({
            type: AUTH_ACTIONS.RESTORE_SESSION,
            payload: { user: response.data.user }
          });
        } catch (error) {
          // Token inválido, limpiar
          storageManager.clearAll();
          dispatch({
            type: AUTH_ACTIONS.RESTORE_SESSION,
            payload: { user: null }
          });
        }
      } else {
        dispatch({
          type: AUTH_ACTIONS.RESTORE_SESSION,
          payload: { user: null }
        });
      }
    };

    restoreSession();
  }, []);

  // Escuchar eventos de logout (de otros tabs o del interceptor)
  useEffect(() => {
    const handleLogout = () => {
      dispatch({ type: AUTH_ACTIONS.LOGOUT });
    };

    window.addEventListener('auth:logout', handleLogout);
    
    return () => {
      window.removeEventListener('auth:logout', handleLogout);
    };
  }, []);

  // Sincronización entre pestañas usando storage events
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'accessToken' && !e.newValue) {
        // Token fue eliminado en otra pestaña
        dispatch({ type: AUTH_ACTIONS.LOGOUT });
      } else if (e.key === 'accessToken' && e.newValue) {
        // Token fue actualizado en otra pestaña
        const storedUser = storageManager.getUser();
        if (storedUser) {
          dispatch({
            type: AUTH_ACTIONS.SET_USER,
            payload: { user: storedUser }
          });
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Login
  const login = useCallback(async (email, password, rememberMe = false) => {
    dispatch({ type: AUTH_ACTIONS.LOGIN_START });

    try {
      const response = await api.post(API_ENDPOINTS.LOGIN, {
        email,
        password,
        rememberMe
      });

      const { user, accessToken, refreshToken } = response.data;

      // Guardar tokens y usuario
      storageManager.setTokens(accessToken, refreshToken, rememberMe);
      storageManager.setUser(user);

      dispatch({
        type: AUTH_ACTIONS.LOGIN_SUCCESS,
        payload: { user }
      });

      return { success: true, user };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Error al iniciar sesión';
      dispatch({
        type: AUTH_ACTIONS.LOGIN_ERROR,
        payload: { error: errorMessage }
      });
      return { success: false, error: errorMessage };
    }
  }, []);

  // Register
  const register = useCallback(async (userData) => {
    dispatch({ type: AUTH_ACTIONS.REGISTER_START });

    try {
      const response = await api.post(API_ENDPOINTS.REGISTER, userData);
      const { user, accessToken, refreshToken } = response.data;

      // Guardar tokens y usuario
      storageManager.setTokens(accessToken, refreshToken, false);
      storageManager.setUser(user);

      dispatch({
        type: AUTH_ACTIONS.REGISTER_SUCCESS,
        payload: { user }
      });

      return { success: true, user };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Error al registrar usuario';
      dispatch({
        type: AUTH_ACTIONS.REGISTER_ERROR,
        payload: { error: errorMessage }
      });
      return { success: false, error: errorMessage };
    }
  }, []);

  // Logout
  const logout = useCallback(async () => {
    try {
      const refreshToken = storageManager.getRefreshToken();
      if (refreshToken) {
        await api.post(API_ENDPOINTS.LOGOUT, { refreshToken });
      }
    } catch (error) {
      console.error('Error al hacer logout:', error);
    } finally {
      storageManager.clearAll();
      dispatch({ type: AUTH_ACTIONS.LOGOUT });
    }
  }, []);

  // Logout de todas las sesiones
  const logoutAll = useCallback(async () => {
    try {
      await api.post(API_ENDPOINTS.LOGOUT_ALL);
    } catch (error) {
      console.error('Error al cerrar todas las sesiones:', error);
    } finally {
      storageManager.clearAll();
      dispatch({ type: AUTH_ACTIONS.LOGOUT });
    }
  }, []);

  // Limpiar error
  const clearError = useCallback(() => {
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
  }, []);

  const value = {
    ...state,
    login,
    register,
    logout,
    logoutAll,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Hook personalizado
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
};

export default AuthContext;