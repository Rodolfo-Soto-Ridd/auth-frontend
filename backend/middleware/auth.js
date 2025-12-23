// middleware/auth.js - Middleware de autenticación
const jwt = require('jsonwebtoken');
const config = require('../config');
const { findUserById } = require('../database');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ 
      error: 'Acceso denegado. Token no proporcionado.' 
    });
  }

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);
    const user = findUserById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ 
        error: 'Usuario no encontrado.' 
      });
    }

    // Agregar información del usuario a la request
    req.user = {
      userId: decoded.userId,
      email: user.email,
      username: user.username
    };
    
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        error: 'Token expirado.',
        code: 'TOKEN_EXPIRED'
      });
    }
    return res.status(403).json({ 
      error: 'Token inválido.' 
    });
  }
};

module.exports = { authenticateToken };