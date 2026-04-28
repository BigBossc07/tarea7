const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');
const apiRoutes = require('./routes/api'); // Importamos tus rutas de la carpeta routes

const app = express();
app.use(cors());
app.use(express.json());

// --- USO DE RUTAS MODULARES ---
// Esto hace que todas las rutas en routes/api.js funcionen con el prefijo /api
app.use('/api', apiRoutes); 

// Sincronización con la base de datos
sequelize.sync({ alter: true }).then(() => {
    app.listen(3006, () => {
        console.log('🚀 Proyecto Estructurado y Funcional en el 3006');
        console.log('🎮 Modo Mario Bros activado en: http://localhost:3006/api/equipos');
    });
}).catch(err => {
    console.error('❌ Error al conectar MySQL:', err);
});