// server.js - Servidor principal
const express = require('express');
const cors = require('cors');
const config = require('./config');
const { initDatabase } = require('./database');
const authRoutes = require('./routes/auth');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Rutas
app.use('/api/auth', authRoutes);

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Servidor funcionando correctamente' });
});

// Ruta protegida de ejemplo
app.get('/api/protected', require('./middleware/auth').authenticateToken, (req, res) => {
  res.json({
    message: '¡Acceso autorizado!',
    user: req.user
  });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Error interno del servidor',
    message: err.message
  });
});

// Inicializar base de datos e iniciar servidor
const startServer = async () => {
  try {
    await initDatabase();
    console.log('✅ Base de datos inicializada');
    console.log('👤 Usuario de prueba: demo@example.com / password123');
    
    app.listen(config.PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${config.PORT}`);
      console.log(`📋 Health check: http://localhost:${config.PORT}/api/health`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar servidor:', error);
    process.exit(1);
  }
};

startServer();