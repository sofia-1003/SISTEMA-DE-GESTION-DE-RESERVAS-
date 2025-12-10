const Usuario = require("../models/Usuario");
const bcrypt = require("bcrypt");

module.exports = {

    // ============================
    //    LISTAR USUARIOS (admin)
    // ============================
    listar: async (req, res) => {
        try {
            const usuarios = await Usuario.findAll({
                attributes: { exclude: ["password"] } // No mandar contraseña
            });

            res.json(usuarios);

        } catch (error) {
            console.error("Error listar usuarios:", error);
            res.status(500).json({ error: "Error al listar usuarios" });
        }
    },

    // ============================
    //      CREAR USUARIO
    // ============================
    crear: async (req, res) => {
        try {
            const { nombre, email, password, rol } = req.body;

            if (!nombre || !email || !password) {
                return res.status(400).json({ error: "Todos los campos son obligatorios" });
            }

            const existe = await Usuario.findOne({ where: { email } });
            if (existe) {
                return res.status(400).json({ error: "Correo ya registrado" });
            }

            const hashed = await bcrypt.hash(password, 10);

            const nuevoUsuario = await Usuario.create({
                nombre,
                email,
                password: hashed,
                rol: rol || "usuario"
            });

            // No devolver password
            const userClean = nuevoUsuario.toJSON();
            delete userClean.password;

            res.status(201).json(userClean);

        } catch (error) {
            console.error("Error crear usuario:", error);
            res.status(500).json({ error: "Error al crear usuario" });
        }
    },

    // ============================
    //  OBTENER USUARIO POR ID
    // ============================
    obtener: async (req, res) => {
        try {
            const usuario = await Usuario.findByPk(req.params.id, {
                attributes: { exclude: ["password"] }
            });

            if (!usuario) {
                return res.status(404).json({ error: "Usuario no encontrado" });
            }

            res.json(usuario);

        } catch (error) {
            console.error("Error obtener usuario:", error);
            res.status(500).json({ error: "Error al obtener usuario" });
        }
    },

    // ============================
    //      ACTUALIZAR USUARIO
    // ============================
    actualizar: async (req, res) => {
        try {
            const usuario = await Usuario.findByPk(req.params.id);

            if (!usuario) {
                return res.status(404).json({ error: "Usuario no encontrado" });
            }

            const { nombre, email, password, rol } = req.body;

            usuario.nombre = nombre ?? usuario.nombre;
            usuario.email = email ?? usuario.email;

            if (password) {
                usuario.password = await bcrypt.hash(password, 10);
            }

            usuario.rol = rol ?? usuario.rol;

            await usuario.save();

            const userClean = usuario.toJSON();
            delete userClean.password;

            res.json(userClean);

        } catch (error) {
            console.error("Error actualizar usuario:", error);
            res.status(500).json({ error: "Error al actualizar usuario" });
        }
    },

    // ============================
    //        ELIMINAR USUARIO
    // ============================
    eliminar: async (req, res) => {
        try {
            const usuario = await Usuario.findByPk(req.params.id);

            if (!usuario) {
                return res.status(404).json({ error: "Usuario no encontrado" });
            }

            await usuario.destroy();

            res.json({ message: "Usuario eliminado correctamente" });

        } catch (error) {
            console.error("Error eliminar usuario:", error);
            res.status(500).json({ error: "Error al eliminar usuario" });
        }
    }
};
