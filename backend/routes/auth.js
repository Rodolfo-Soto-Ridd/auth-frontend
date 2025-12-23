// routes/auth.js - Rutas de autenticación
const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const {
  register,
  login,
  refresh,
  logout,
  logoutAll,
  getCurrentUser
} = require('../controllers/authController');

// Rutas públicas
router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refresh);

// Rutas protegidas
router.post('/logout', authenticateToken, logout);
router.post('/logout-all', authenticateToken, logoutAll);
router.get('/me', authenticateToken, getCurrentUser);

module.exports = router;