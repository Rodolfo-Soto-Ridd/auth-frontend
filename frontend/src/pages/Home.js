// src/pages/Home.js - Página de inicio
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.title}>Sistema de Autenticación Completo</h1>
        <p style={styles.subtitle}>
          Implementación profesional con React, Context API, useReducer y JWT
        </p>

        {isAuthenticated ? (
          <div style={styles.welcomeBox}>
            <p style={styles.welcomeText}>
              ¡Bienvenido de nuevo, <strong>{user?.name}</strong>!
            </p>
            <Link to="/dashboard" style={styles.primaryButton}>
              Ir al Dashboard
            </Link>
          </div>
        ) : (
          <div style={styles.actions}>
            <Link to="/login" style={styles.primaryButton}>
              Iniciar Sesión
            </Link>
            <Link to="/register" style={styles.secondaryButton}>
              Registrarse
            </Link>
          </div>
        )}
      </div>

      <div style={styles.features}>
        <h2 style={styles.featuresTitle}>Características Implementadas</h2>
        <div style={styles.featureGrid}>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🔐</div>
            <h3 style={styles.featureTitle}>Autenticación JWT</h3>
            <p style={styles.featureDescription}>
              Sistema completo con Access Token y Refresh Token
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🔄</div>
            <h3 style={styles.featureTitle}>Renovación Automática</h3>
            <p style={styles.featureDescription}>
              Tokens se renuevan automáticamente mediante interceptores
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>💾</div>
            <h3 style={styles.featureTitle}>Recordar Sesión</h3>
            <p style={styles.featureDescription}>
              Persistencia de sesión entre navegaciones (30 días)
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🔀</div>
            <h3 style={styles.featureTitle}>Sincronización</h3>
            <p style={styles.featureDescription}>
              Estado sincronizado entre pestañas del navegador
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🛡️</div>
            <h3 style={styles.featureTitle}>Rutas Protegidas</h3>
            <p style={styles.featureDescription}>
              Control de acceso con redirecciones automáticas
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>⚙️</div>
            <h3 style={styles.featureTitle}>useReducer</h3>
            <p style={styles.featureDescription}>
              Gestión de estado predecible con Context API
            </p>
          </div>
        </div>
      </div>

      <div style={styles.tech}>
        <h2 style={styles.techTitle}>Stack Tecnológico</h2>
        <div style={styles.techGrid}>
          <div style={styles.techItem}>
            <strong>Frontend:</strong> React, React Router, Axios
          </div>
          <div style={styles.techItem}>
            <strong>Backend:</strong> Node.js, Express, JWT
          </div>
          <div style={styles.techItem}>
            <strong>Seguridad:</strong> bcryptjs, JWT tokens
          </div>
          <div style={styles.techItem}>
            <strong>Storage:</strong> localStorage, sessionStorage
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
  },
  hero: {
    backgroundColor: '#3498db',
    color: 'white',
    padding: '80px 20px',
    textAlign: 'center',
  },
  title: {
    fontSize: '42px',
    fontWeight: 'bold',
    marginBottom: '16px',
  },
  subtitle: {
    fontSize: '18px',
    marginBottom: '40px',
    opacity: 0.9,
  },
  welcomeBox: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: '24px',
    borderRadius: '8px',
    maxWidth: '400px',
    margin: '0 auto',
  },
  welcomeText: {
    fontSize: '18px',
    marginBottom: '20px',
  },
  actions: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  primaryButton: {
    padding: '14px 32px',
    backgroundColor: 'white',
    color: '#3498db',
    textDecoration: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: '600',
    display: 'inline-block',
  },
  secondaryButton: {
    padding: '14px 32px',
    backgroundColor: 'transparent',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: '600',
    display: 'inline-block',
    border: '2px solid white',
  },
  features: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '60px 20px',
  },
  featuresTitle: {
    fontSize: '32px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '40px',
    color: '#333',
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px',
  },
  featureCard: {
    backgroundColor: 'white',
    padding: '32px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  featureIcon: {
    fontSize: '48px',
    marginBottom: '16px',
  },
  featureTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '12px',
    color: '#333',
  },
  featureDescription: {
    fontSize: '14px',
    color: '#666',
    lineHeight: '1.6',
  },
  tech: {
    backgroundColor: '#34495e',
    color: 'white',
    padding: '60px 20px',
  },
  techTitle: {
    fontSize: '32px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '40px',
  },
  techGrid: {
    maxWidth: '800px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '24px',
  },
  techItem: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: '20px',
    borderRadius: '4px',
    fontSize: '16px',
  },
};

export default Home;