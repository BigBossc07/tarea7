const User = require('./src/models/User');
const bcrypt = require('bcrypt');
const sequelize = require('./src/config/db');

async function fixUser() {
    try {
        await sequelize.authenticate();
        console.log('✅ Conectado a la BD para arreglar usuario...');
        
        // Buscar al usuario que tiene problemas
        const user = await User.findOne({ where: { email: 'zanderfloresc07@gmail.com' } });
        
        if (user) {
            // Sabemos por tu captura que la contraseña que intentas es 123456789
            const hashedPassword = await bcrypt.hash('123456789', 10);
            user.password = hashedPassword;
            await user.save();
            console.log('🎮 ¡LISTO! El usuario zanderfloresc07@gmail.com ha sido arreglado.');
            console.log('🔑 La contraseña ahora está encriptada y sigue siendo: 123456789');
        } else {
            console.log('No se encontró el usuario, creándolo desde cero...');
            const hashedPassword = await bcrypt.hash('123456789', 10);
            await User.create({
                nombre: 'Zander Admin',
                email: 'zanderfloresc07@gmail.com',
                password: hashedPassword
            });
            console.log('🎮 ¡LISTO! Usuario creado de cero con contraseña: 123456789');
        }
    } catch (e) {
        console.error('Error:', e);
    } finally {
        process.exit();
    }
}

fixUser();
