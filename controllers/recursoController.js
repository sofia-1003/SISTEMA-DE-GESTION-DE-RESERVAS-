const Recurso = require("../models/recurso");

module.exports = {

    // ============================
    //       LISTAR RECURSO
    // ============================
    listar: async (req, res) => {
        try {
            const recursos = await Recurso.findAll();
            res.json(recursos);
        } catch (error) {
            console.error("Error listar recursos:", error);
            res.status(500).json({ error: "Error al listar los recursos" });
        }
    },

    // ============================
    //       CREAR RECURSO
    // ============================
    crear: async (req, res) => {
        try {
            const { nombre, descripcion, tipo } = req.body;

            if (!nombre || !tipo) {
                return res.status(400).json({ error: "Nombre y tipo son obligatorios" });
            }

            const nuevoRecurso = await Recurso.create({
                nombre,
                descripcion,
                tipo
            });

            res.status(201).json(nuevoRecurso);

        } catch (error) {
            console.error("Error crear recurso:", error);
            res.status(500).json({ error: "Error al crear el recurso" });
        }
    },

    // ============================
    //   OBTENER RECURSO POR ID
    // ============================
    obtener: async (req, res) => {
        try {
            const recurso = await Recurso.findByPk(req.params.id);

            if (!recurso) {
                return res.status(404).json({ error: "Recurso no encontrado" });
            }

            res.json(recurso);

        } catch (error) {
            console.error("Error obtener recurso:", error);
            res.status(500).json({ error: "Error al obtener el recurso" });
        }
    },

    // ============================
    //       ACTUALIZAR RECURSO
    // ============================
    actualizar: async (req, res) => {
        try {
            const recurso = await Recurso.findByPk(req.params.id);

            if (!recurso) {
                return res.status(404).json({ error: "Recurso no encontrado" });
            }

            const { nombre, descripcion, tipo } = req.body;

            recurso.nombre = nombre ?? recurso.nombre;
            recurso.descripcion = descripcion ?? recurso.descripcion;
            recurso.tipo = tipo ?? recurso.tipo;

            await recurso.save();

            res.json(recurso);

        } catch (error) {
            console.error("Error actualizar recurso:", error);
            res.status(500).json({ error: "Error al actualizar el recurso" });
        }
    },

    // ============================
    //        ELIMINAR RECURSO
    // ============================
    eliminar: async (req, res) => {
        try {
            const recurso = await Recurso.findByPk(req.params.id);

            if (!recurso) {
                return res.status(404).json({ error: "Recurso no encontrado" });
            }

            await recurso.destroy();

            res.json({ message: "Recurso eliminado correctamente" });

        } catch (error) {
            console.error("Error eliminar recurso:", error);
            res.status(500).json({ error: "Error al eliminar el recurso" });
        }
    }
};
