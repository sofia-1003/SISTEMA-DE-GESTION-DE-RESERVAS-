const Reserva = require("../models/Reserva");
const Recurso = require("../models/recurso");
const Usuario = require("../models/Usuario");

module.exports = {

    // =================================
    //  1. Reservas del usuario (JWT)
    // =================================
    misReservas: async (req, res) => {
        try {
            const reservas = await Reserva.findAll({
                where: { usuarioId: req.user.id },
                include: [Recurso],
            });

            res.json(reservas);

        } catch (error) {
            console.error("Error mis reservas:", error);
            res.status(500).json({ error: "Error al obtener tus reservas" });
        }
    },

    // =================================
    //  2. Crear reserva
    // =================================
    crear: async (req, res) => {
        try {
            const { recursoId, fechaInicio, fechaFin } = req.body;

            if (!recursoId || !fechaInicio || !fechaFin) {
                return res.status(400).json({ error: "Todos los campos son obligatorios" });
            }

            const reserva = await Reserva.create({
                usuarioId: req.user.id,
                recursoId,
                fechaInicio,
                fechaFin,
                estado: "pendiente",
            });

            res.status(201).json(reserva);

        } catch (error) {
            console.error("Error crear reserva:", error);
            res.status(500).json({ error: "Error al crear la reserva" });
        }
    },

    // =================================
    //  3. Cancelar reserva (solo usuario)
    // =================================
    cancelar: async (req, res) => {
        try {
            const eliminado = await Reserva.destroy({
                where: {
                    id: req.params.id,
                    usuarioId: req.user.id,
                },
            });

            if (!eliminado) {
                return res.status(404).json({ error: "Reserva no encontrada" });
            }

            res.json({ mensaje: "Reserva cancelada correctamente" });

        } catch (error) {
            console.error("Error cancelar reserva:", error);
            res.status(500).json({ error: "Error al cancelar la reserva" });
        }
    },

    // =================================
    //  4. Listar todas las reservas (admin)
    // =================================
    listarTodas: async (req, res) => {
        try {
            const reservas = await Reserva.findAll({
                include: [Usuario, Recurso],
            });

            res.json(reservas);

        } catch (error) {
            console.error("Error listar todas:", error);
            res.status(500).json({ error: "Error al obtener todas las reservas" });
        }
    },

    // =================================
    //  5. Cambiar estado (admin)
    // =================================
    cambiarEstado: async (req, res) => {
        try {
            const { estado } = req.body;

            if (!estado) {
                return res.status(400).json({ error: "El estado es obligatorio" });
            }

            const actualizado = await Reserva.update(
                { estado },
                { where: { id: req.params.id } }
            );

            res.json({ mensaje: "Estado actualizado correctamente" });

        } catch (error) {
            console.error("Error cambiar estado:", error);
            res.status(500).json({ error: "Error al actualizar el estado" });
        }
    }

};
