const express = require('express');
const router = express.Router();
const equipmentController = require('../controllers/equipmentController');
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const authenticateToken = require('../middlewares/auth');

const SECRET = 'FIRMA_SECRETA_SENATI';

// --- RUTAS DE USUARIOS ---
router.post('/register', async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        const newUser = await User.create({
            ...req.body,
            password: hashedPassword
        });
        res.status(201).json({ mensaje: 'Registrado', usuario: newUser });
    } catch (e) { res.status(400).json({ error: e.message }); }
});

router.post('/login', async (req, res) => {
    const user = await User.findOne({ where: { email: req.body.email } });
    if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
        return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: '1h' });
    res.json({ token });
});

// --- RUTAS DE EQUIPOS (Llamando al controlador de Mario Bros) ---
router.get('/equipos', equipmentController.getAll);
router.get('/equipos/:id', equipmentController.getById);
router.post('/equipos', authenticateToken, equipmentController.create);
router.put('/equipos/:id', authenticateToken, equipmentController.update);
router.delete('/equipos/:id', authenticateToken, equipmentController.delete);

module.exports = router;