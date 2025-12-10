const express = require("express");
const router = express.Router();

const reservaController = require("../controllers/reservaController");
const {
    verificarToken,
    soloAdmin,
    soloUsuario
} = require("../middleware/authMiddleware");

// ======================================
//           RUTAS PARA USUARIO
// ======================================

// Mis reservas (solo usuario autenticado)
router.get("/mias", verificarToken, reservaController.misReservas);

// Crear reserva (usuario autenticado)
router.post("/", verificarToken, reservaController.crear);

// Cancelar mi reserva
router.delete("/:id", verificarToken, reservaController.cancelar);


// ======================================
//             RUTAS ADMIN
// ======================================

// Listar todas las reservas
router.get("/", verificarToken, soloAdmin, reservaController.listarTodas);

// Cambiar estado de una reserva
router.put("/:id/estado", verificarToken, soloAdmin, reservaController.cambiarEstado);

module.exports = router;
