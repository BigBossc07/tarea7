const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('User', {
    nombre: { 
        type: DataTypes.STRING, 
        allowNull: false,
        field: 'name' // <--- ESTO SOLUCIONA EL ERROR: mapea a la columna 'name' de MySQL
    },
    email: { 
        type: DataTypes.STRING, 
        allowNull: false, 
        unique: true 
    },
    password: { 
        type: DataTypes.STRING, 
        allowNull: false 
    }
}, {
    tableName: 'users', // Asegúrate de que tu tabla se llame 'users' en phpMyAdmin
    timestamps: false   // SENATI no suele pedir createdAt/updatedAt, así que lo apagamos
});

module.exports = User;