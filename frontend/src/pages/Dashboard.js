// src/pages/Dashboard.js - Dashboard protegido
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { API_ENDPOINTS } from '../config/api';
import storageManager from '../utils/storage';

const Dashboard = () => {
  const { user, logout, logoutAll } = useAuth();
  const [protectedData, setProtectedData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const rememberMe = storageManager.getRememberMe();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleLogoutAll = async () => {
    if (window.confirm('¿Cerrar sesión en todos los dispositivos?')) {
      await logoutAll();
      navigate('/login');
    }
  };

  const fetchProtectedData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(API_ENDPOINTS.PROTECTED);
      setProtectedData(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProtectedData();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Dashboard</h1>
        <div style={styles.actions}>
          <button onClick={handleLogoutAll} style={styles.logoutAllButton}>
            Cerrar todas las sesiones
          </button>
          <button onClick={handleLogout} style={styles.logoutButton}>
            Cerrar Sesión
          </button>
        </div>
      </div>

      <div style={styles.content}>
        {/* Información del usuario */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Información de Usuario</h2>
          <div style={styles.infoGrid}>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Nombre:</span>
              <span style={styles.infoValue}>{user?.name}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Usuario:</span>
              <span style={styles.infoValue}>{user?.username}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Email:</span>
              <span style={styles.infoValue}>{user?.email}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>ID:</span>
              <span style={styles.infoValue}>{user?.id}</span>
            </div>
          </div>
        </div>

        {/* Estado de la sesión */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Estado de Sesión</h2>
          <div style={styles.sessionInfo}>
            <div style={styles.sessionItem}>
              <span style={styles.sessionIcon}>
                {rememberMe ? '✓' : '○'}
              </span>
              <div>
                <div style={styles.sessionLabel}>Recordar Sesión</div>
                <div style={styles.sessionValue}>
                  {rememberMe 
                    ? 'Activo - La sesión persiste entre navegaciones' 
                    : 'Inactivo - La sesión expira al cerrar el navegador'}
                </div>
              </div>
            </div>
            <div style={styles.sessionItem}>
              <span style={styles.sessionIcon}>🔐</span>
              <div>
                <div style={styles.sessionLabel}>Renovación Automática</div>
                <div style={styles.sessionValue}>
                  El token se renueva automáticamente cuando expira
                </div>
              </div>
            </div>
            <div style={styles.sessionItem}>
              <span style={styles.sessionIcon}>🔄</span>
              <div>
                <div style={styles.sessionLabel}>Sincronización</div>
                <div style={styles.sessionValue}>
                  El estado se sincroniza entre pestañas del navegador
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Datos protegidos */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>Datos Protegidos</h2>
            <button 
              onClick={fetchProtectedData} 
              disabled={loading}
              style={styles.refreshButton}
            >
              {loading ? '⟳' : '↻'} Recargar
            </button>
          </div>
          
          {loading && (
            <div style={styles.loadingText}>Cargando datos...</div>
          )}
          
          {error && (
            <div style={styles.errorBox}>
              <strong>Error:</strong> {error}
            </div>
          )}
          
          {protectedData && !loading && (
            <div style={styles.dataBox}>
              <pre style={styles.pre}>
                {JSON.stringify(protectedData, null, 2)}
              </pre>
            </div>
          )}
        </div>

        {/* Características */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Características Implementadas</h2>
          <ul style={styles.featureList}>
            <li style={styles.featureItem}>
              ✓ Autenticación con JWT (Access Token + Refresh Token)
            </li>
            <li style={styles.featureItem}>
              ✓ Renovación automática de tokens mediante interceptores
            </li>
            <li style={styles.featureItem}>
              ✓ Opción "Recordar sesión" con persistencia de 30 días
            </li>
            <li style={styles.featureItem}>
              ✓ Sincronización de estado entre pestañas
            </li>
            <li style={styles.featureItem}>
              ✓ Rutas protegidas con redirección automática
            </li>
            <li style={styles.featureItem}>
              ✓ Gestión de estados con useReducer
            </li>
            <li style={styles.featureItem}>
              ✓ Manejo de errores y estados de carga
            </li>
            <li style={styles.featureItem}>
              ✓ Cierre de sesión en todos los dispositivos
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    padding: '20px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    flexWrap: 'wrap',
    gap: '16px',
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#333',
    margin: 0,
  },
  actions: {
    display: 'flex',
    gap: '12px',
  },
  logoutButton: {
    padding: '10px 20px',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '14px',
    cursor: 'pointer',
    fontWeight: '500',
  },
  logoutAllButton: {
    padding: '10px 20px',
    backgroundColor: '#95a5a6',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '14px',
    cursor: 'pointer',
    fontWeight: '500',
  },
  content: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  card: {
    backgroundColor: 'white',
    padding: '24px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '16px',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '16px',
  },
  infoItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  infoLabel: {
    fontSize: '14px',
    color: '#666',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: '16px',
    color: '#333',
  },
  sessionInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  sessionItem: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
  },
  sessionIcon: {
    fontSize: '24px',
  },
  sessionLabel: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '4px',
  },
  sessionValue: {
    fontSize: '14px',
    color: '#666',
    lineHeight: '1.5',
  },
  refreshButton: {
    padding: '8px 16px',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '14px',
    cursor: 'pointer',
  },
  loadingText: {
    textAlign: 'center',
    color: '#666',
    padding: '20px',
  },
  errorBox: {
    backgroundColor: '#fee',
    border: '1px solid #fcc',
    borderRadius: '4px',
    padding: '12px',
    color: '#c33',
  },
  dataBox: {
    backgroundColor: '#f9f9f9',
    border: '1px solid #e0e0e0',
    borderRadius: '4px',
    padding: '16px',
  },
  pre: {
    margin: 0,
    fontSize: '14px',
    lineHeight: '1.5',
    overflow: 'auto',
  },
  featureList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  featureItem: {
    padding: '12px 0',
    borderBottom: '1px solid #eee',
    fontSize: '14px',
    color: '#333',
  },
};

export default Dashboard;