// config.js - Configuración del servidor
module.exports = {
  PORT: process.env.PORT || 5000,
  JWT_SECRET: process.env.JWT_SECRET || 'tu_secreto_super_seguro_cambialo_en_produccion',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'tu_refresh_secret_super_seguro',
  JWT_EXPIRES_IN: '15m', // Token de acceso expira en 15 minutos
  JWT_REFRESH_EXPIRES_IN: '7d', // Refresh token expira en 7 días
  REMEMBER_ME_EXPIRES_IN: '30d' // Si "recordar sesión" está activo
};