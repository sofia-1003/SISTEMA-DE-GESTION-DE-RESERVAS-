const jwt = require("jsonwebtoken");

module.exports = {

    //      VERIFICAR TOKEN JWT
    verificarToken(req, res, next) {
        try {
            // Leer el token del header
            const header = req.headers["authorization"];

            if (!header) {
                return res.status(401).json({ mensaje: "Token no proporcionado" });
            }

            // Formato esperado: "Bearer TOKEN"
            const token = header.split(" ")[1];

            if (!token) {
                return res.status(401).json({ mensaje: "Token inválido" });
            }

            // Verificar token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Guardar info del user en req
            req.user = decoded;

            next();

        } catch (error) {
            console.error("Error verificando token:", error);
            res.status(403).json({ mensaje: "Token inválido o expirado" });
        }
    },

    //     PERMITIR SOLO ADMIN
    soloAdmin(req, res, next) {
        try {
            if (req.user.rol !== "admin") {
                return res.status(403).json({ mensaje: "Acceso solo para administradores" });
            }
            next();
        } catch (error) {
            return res.status(403).json({ mensaje: "No autorizado" });
        }
    },

    //   PERMITIR SOLO USUARIO NORMAL
    soloUsuario(req, res, next) {
        try {
            if (req.user.rol !== "usuario") {
                return res.status(403).json({ mensaje: "Acceso solo para usuarios normales" });
            }
            next();
        } catch (error) {
            return res.status(403).json({ mensaje: "No autorizado" });
        }
    }
};
