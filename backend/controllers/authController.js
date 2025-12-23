// controllers/authController.js - Controladores de autenticación
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config');
const {
  findUserByEmail,
  findUserByUsername,
  findUserById,
  createUser,
  saveRefreshToken,
  removeRefreshToken,
  isRefreshTokenValid,
  removeAllRefreshTokens
} = require('../database');

// Generar tokens
const generateTokens = (userId, rememberMe = false) => {
  const accessToken = jwt.sign(
    { userId },
    config.JWT_SECRET,
    { expiresIn: config.JWT_EXPIRES_IN }
  );

  const refreshTokenExpiry = rememberMe 
    ? config.REMEMBER_ME_EXPIRES_IN 
    : config.JWT_REFRESH_EXPIRES_IN;

  const refreshToken = jwt.sign(
    { userId },
    config.JWT_REFRESH_SECRET,
    { expiresIn: refreshTokenExpiry }
  );

  return { accessToken, refreshToken };
};

// Registro de usuario
const register = async (req, res) => {
  try {
    const { username, email, password, name } = req.body;

    // Validación básica
    if (!username || !email || !password) {
      return res.status(400).json({
        error: 'Todos los campos son requeridos.'
      });
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: 'Formato de email inválido.'
      });
    }

    // Validar longitud de contraseña
    if (password.length < 6) {
      return res.status(400).json({
        error: 'La contraseña debe tener al menos 6 caracteres.'
      });
    }

    // Verificar si el usuario ya existe
    if (findUserByEmail(email)) {
      return res.status(409).json({
        error: 'El email ya está registrado.'
      });
    }

    if (findUserByUsername(username)) {
      return res.status(409).json({
        error: 'El nombre de usuario ya está en uso.'
      });
    }

    // Crear usuario
    const newUser = await createUser({ username, email, password, name });

    // Generar tokens
    const { accessToken, refreshToken } = generateTokens(newUser.id);
    saveRefreshToken(newUser.id, refreshToken);

    res.status(201).json({
      message: 'Usuario registrado exitosamente.',
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        name: newUser.name
      },
      accessToken,
      refreshToken
    });
  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({
      error: 'Error al registrar usuario.'
    });
  }
};

// Login de usuario
const login = async (req, res) => {
  try {
    const { email, password, rememberMe = false } = req.body;

    // Validación básica
    if (!email || !password) {
      return res.status(400).json({
        error: 'Email y contraseña son requeridos.'
      });
    }

    // Buscar usuario
    const user = findUserByEmail(email);
    if (!user) {
      return res.status(401).json({
        error: 'Credenciales inválidas.'
      });
    }

    // Verificar contraseña
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        error: 'Credenciales inválidas.'
      });
    }

    // Generar tokens
    const { accessToken, refreshToken } = generateTokens(user.id, rememberMe);
    saveRefreshToken(user.id, refreshToken);

    res.json({
      message: 'Login exitoso.',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        name: user.name
      },
      accessToken,
      refreshToken,
      rememberMe
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      error: 'Error al iniciar sesión.'
    });
  }
};

// Refresh token
const refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({
        error: 'Refresh token no proporcionado.'
      });
    }

    // Verificar el refresh token
    let decoded;
    try {
      decoded = jwt.verify(refreshToken, config.JWT_REFRESH_SECRET);
    } catch (error) {
      return res.status(403).json({
        error: 'Refresh token inválido o expirado.',
        code: 'REFRESH_TOKEN_EXPIRED'
      });
    }

    // Verificar que el token esté en la base de datos
    if (!isRefreshTokenValid(decoded.userId, refreshToken)) {
      return res.status(403).json({
        error: 'Refresh token no válido.'
      });
    }

    // Verificar que el usuario exista
    const user = findUserById(decoded.userId);
    if (!user) {
      return res.status(403).json({
        error: 'Usuario no encontrado.'
      });
    }

    // Generar nuevo access token
    const accessToken = jwt.sign(
      { userId: user.id },
      config.JWT_SECRET,
      { expiresIn: config.JWT_EXPIRES_IN }
    );

    res.json({
      accessToken,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        name: user.name
      }
    });
  } catch (error) {
    console.error('Error en refresh:', error);
    res.status(500).json({
      error: 'Error al renovar token.'
    });
  }
};

// Logout
const logout = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const userId = req.user.userId;

    if (refreshToken) {
      removeRefreshToken(userId, refreshToken);
    }

    res.json({
      message: 'Logout exitoso.'
    });
  } catch (error) {
    console.error('Error en logout:', error);
    res.status(500).json({
      error: 'Error al cerrar sesión.'
    });
  }
};

// Logout de todas las sesiones
const logoutAll = async (req, res) => {
  try {
    const userId = req.user.userId;
    removeAllRefreshTokens(userId);

    res.json({
      message: 'Todas las sesiones han sido cerradas.'
    });
  } catch (error) {
    console.error('Error en logoutAll:', error);
    res.status(500).json({
      error: 'Error al cerrar sesiones.'
    });
  }
};

// Obtener usuario actual
const getCurrentUser = async (req, res) => {
  try {
    const user = findUserById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({
        error: 'Usuario no encontrado.'
      });
    }

    res.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        name: user.name
      }
    });
  } catch (error) {
    console.error('Error en getCurrentUser:', error);
    res.status(500).json({
      error: 'Error al obtener usuario.'
    });
  }
};

module.exports = {
  register,
  login,
  refresh,
  logout,
  logoutAll,
  getCurrentUser
};