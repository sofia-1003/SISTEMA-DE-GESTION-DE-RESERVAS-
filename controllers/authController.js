const Usuario = require("../models/Usuario");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports = {
    
    //       REGISTRO
    register: async (req, res) => {
        try {
            const { nombre, email, password, rol } = req.body;

            if (!nombre || !email || !password) {
                return res.status(400).json({ error: "Todos los campos son obligatorios" });
            }

            const existe = await Usuario.findOne({ where: { email } });
            if (existe) {
                return res.status(400).json({ error: "El email ya está registrado" });
            }

            const hashed = await bcrypt.hash(password, 10);

            const nuevoUsuario = await Usuario.create({
                nombre,
                email,
                password: hashed,
                rol: rol || "usuario"
            });

            res.status(201).json({
                message: "Usuario registrado correctamente",
                usuario: nuevoUsuario
            });

        } catch (error) {
            console.error("Error Register:", error);
            res.status(500).json({ error: "Error en el registro" });
        }
    },
    
    //           LOGIN
    login: async (req, res) => {
        try {
            const { email, password } = req.body;

            const usuario = await Usuario.findOne({ where: { email } });

            if (!usuario) {
                return res.status(404).json({ error: "Usuario no encontrado" });
            }

            const match = await bcrypt.compare(password, usuario.password);

            if (!match) {
                return res.status(400).json({ error: "Contraseña incorrecta" });
            }

            
            //  CLAVE DEL CAMBIO: Generar TOKEN JWT 
            
            const token = jwt.sign(
                {
                    id: usuario.id,
                    nombre: usuario.nombre,
                    rol: usuario.rol
                },
                process.env.JWT_SECRET,
                { expiresIn: "4h" }
            );

            // para mantener la sesión
            req.session.usuario = {
                id: usuario.id,
                nombre: usuario.nombre,
                rol: usuario.rol
            };

            return res.json({
                message: "Inicio de sesión exitoso",
                usuario: req.session.usuario,
                token
            });

        } catch (error) {
            console.error("Error Login:", error);
            res.status(500).json({ error: "Error en el login" });
        }
    },

    //           LOGOUT
    logout: (req, res) => {
        req.session.destroy(() => {
            res.json({ message: "Sesión cerrada" });
        });
    }
};
