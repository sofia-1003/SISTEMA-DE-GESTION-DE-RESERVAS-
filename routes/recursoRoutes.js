const express = require("express");
const router = express.Router();

const recursoController = require("../controllers/recursoController");
const {
    verificarToken,
    soloAdmin
} = require("../middleware/authMiddleware");

// ===============================
//        RUTAS PROTEGIDAS
// ===============================

// Listar recursos (cualquier usuario autenticado)
router.get("/", verificarToken, recursoController.listar);

// Crear recurso (solo admin)
router.post("/", verificarToken, soloAdmin, recursoController.crear);

// Obtener recurso por ID (autenticado)
router.get("/:id", verificarToken, recursoController.obtener);

// Actualizar recurso (solo admin)
router.put("/:id", verificarToken, soloAdmin, recursoController.actualizar);

// Eliminar recurso (solo admin)
router.delete("/:id", verificarToken, soloAdmin, recursoController.eliminar);

module.exports = router;
