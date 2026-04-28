const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Equipment = sequelize.define('Equipment', {
    nombre: { type: DataTypes.STRING, allowNull: false },
    tipo: { type: DataTypes.STRING },
    estado: { type: DataTypes.STRING, defaultValue: 'Funcional' }
});

module.exports = Equipment;