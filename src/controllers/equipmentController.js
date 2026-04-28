const Equipment = require('../models/Equipment');

// 1. GET - LISTAR TODO (Estilo Mario Bros / World Map)
exports.getAll = async (req, res) => {
    try {
        const equipos = await Equipment.findAll();
        
        // Transformación visual para el informe
        const marioFormat = equipos.map(e => ({
            "id": e.id,
            "raw_nombre": e.nombre,
            "raw_tipo": e.tipo,
            "raw_estado": e.estado,
            "WORLD_STAGE": `🚩 LEVEL ${e.id}-1`,
            "ITEM_NAME": `🍄 ${e.nombre.toUpperCase()}`,
            "RANKING": "⭐ LEGENDARY ITEM",
            "HP_LIFE": `❤️❤️❤️ [${e.estado.toUpperCase()}]`,
            "CATEGORY": `🎮 ${e.tipo ? e.tipo.toUpperCase() : 'PERIPHERAL'}`,
            "TIME_ATTACK": e.createdAt,
            "CONNECTION": "CONNECTED ✅"
        }));

        res.json(marioFormat);
    } catch (error) {
        res.status(500).json({ status: "GAME OVER", error: error.message });
    }
};

// 2. GET POR ID (Búsqueda de nivel)
exports.getById = async (req, res) => {
    try {
        const equipo = await Equipment.findByPk(req.params.id);
        if (!equipo) return res.status(404).json({ status: "LEVEL NOT FOUND 💀" });
        
        res.json({
            "SELECTED_STAGE": `LEVEL ${equipo.id}`,
            "ITEM_INFO": `🍄 ${equipo.nombre}`,
            "STATUS": "READY! 🚩"
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3. POST - CREAR (Nuevo Power-Up)
exports.create = async (req, res) => {
    try {
        const nuevoEquipo = await Equipment.create(req.body);
        res.status(201).json({
            "MESSAGE": "¡NUEVO ITEM DESBLOQUEADO! 🌟",
            "DATA": nuevoEquipo
        });
    } catch (error) {
        res.status(400).json({ error: "No se pudo spawnear el item" });
    }
};

// 4. PUT - ACTUALIZAR (Mejorar Item)
exports.update = async (req, res) => {
    try {
        const equipo = await Equipment.findByPk(req.params.id);
        if (!equipo) return res.status(404).json({ message: "Item perdido" });

        await equipo.update(req.body);
        res.json({ "MESSAGE": "¡POWER-UP ACTUALIZADO! 🛠️" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// 5. DELETE - ELIMINAR (Game Over para el item)
exports.delete = async (req, res) => {
    try {
        const equipo = await Equipment.findByPk(req.params.id);
        if (!equipo) return res.status(404).json({ message: "Nada que eliminar" });

        await equipo.destroy();
        res.json({ "MESSAGE": "ITEM ELIMINADO 🔥 (BOOM!)" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};