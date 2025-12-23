// database.js - Base de datos en memoria (simulación)
const bcrypt = require('bcryptjs');

// Simulación de base de datos en memoria
const users = [];
const refreshTokens = new Map(); // userId -> [refreshTokens]

// Crear usuario de prueba
const initDatabase = async () => {
  const hashedPassword = await bcrypt.hash('password123', 10);
  users.push({
    id: '1',
    username: 'demo',
    email: 'demo@example.com',
    password: hashedPassword,
    name: 'Usuario Demo',
    createdAt: new Date()
  });
};

// Funciones de usuario
const findUserByEmail = (email) => {
  return users.find(u => u.email === email);
};

const findUserByUsername = (username) => {
  return users.find(u => u.username === username);
};

const findUserById = (id) => {
  return users.find(u => u.id === id);
};

const createUser = async (userData) => {
  const hashedPassword = await bcrypt.hash(userData.password, 10);
  const newUser = {
    id: Date.now().toString(),
    username: userData.username,
    email: userData.email,
    password: hashedPassword,
    name: userData.name,
    createdAt: new Date()
  };
  users.push(newUser);
  return newUser;
};

// Funciones de refresh tokens
const saveRefreshToken = (userId, token) => {
  if (!refreshTokens.has(userId)) {
    refreshTokens.set(userId, []);
  }
  refreshTokens.get(userId).push(token);
};

const removeRefreshToken = (userId, token) => {
  if (refreshTokens.has(userId)) {
    const tokens = refreshTokens.get(userId).filter(t => t !== token);
    refreshTokens.set(userId, tokens);
  }
};

const isRefreshTokenValid = (userId, token) => {
  return refreshTokens.has(userId) && refreshTokens.get(userId).includes(token);
};

const removeAllRefreshTokens = (userId) => {
  refreshTokens.delete(userId);
};

module.exports = {
  initDatabase,
  findUserByEmail,
  findUserByUsername,
  findUserById,
  createUser,
  saveRefreshToken,
  removeRefreshToken,
  isRefreshTokenValid,
  removeAllRefreshTokens
};