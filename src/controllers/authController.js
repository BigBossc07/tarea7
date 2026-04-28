const User = require('../models/User'); // SIN LLAVES { }
const bcrypt = require('bcrypt');

exports.register = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // El modelo 'User' debe ser el que exportamos en models/User.js
        const newUser = await User.create({ 
            nombre,
            email,
            password: hashedPassword
        });
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};