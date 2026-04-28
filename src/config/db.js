const { Sequelize } = require('sequelize');

// Datos directos de Wampserver para evitar errores de .env
const sequelize = new Sequelize('tarea7_db', 'root', '', {
  host: '127.0.0.1',
  dialect: 'mysql',
  logging: false // Esto limpiará tu terminal de mensajes extra
});

// Verificación de conexión
sequelize.authenticate()
  .then(() => console.log('✅ Conexión a MySQL establecida con éxito.'))
  .catch(err => console.error('❌ No se pudo conectar a la base de datos:', err));

module.exports = sequelize;