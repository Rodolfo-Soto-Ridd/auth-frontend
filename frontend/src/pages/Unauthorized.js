// src/pages/Unauthorized.js - Página de acceso denegado
import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <div style={styles.iconContainer}>
          <span style={styles.icon}>🔒</span>
        </div>
        <h1 style={styles.title}>Acceso Denegado</h1>
        <p style={styles.description}>
          No tienes permiso para acceder a esta página.
          Por favor, inicia sesión para continuar.
        </p>
        <div style={styles.actions}>
          <Link to="/login" style={styles.button}>
            Ir al Login
          </Link>
          <Link to="/" style={styles.secondaryButton}>
            Volver al Inicio
          </Link>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    padding: '20px',
  },
  content: {
    textAlign: 'center',
    maxWidth: '500px',
  },
  iconContainer: {
    marginBottom: '20px',
  },
  icon: {
    fontSize: '80px',
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '16px',
  },
  description: {
    fontSize: '16px',
    color: '#666',
    lineHeight: '1.6',
    marginBottom: '32px',
  },
  actions: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  button: {
    padding: '12px 24px',
    backgroundColor: '#3498db',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: '500',
    display: 'inline-block',
  },
  secondaryButton: {
    padding: '12px 24px',
    backgroundColor: '#95a5a6',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: '500',
    display: 'inline-block',
  },
};

export default Unauthorized;