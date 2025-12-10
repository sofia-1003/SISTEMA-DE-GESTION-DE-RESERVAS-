const express = require("express");
const router = express.Router();

const usuarioController = require("../controllers/usuarioController");
const {
    verificarToken,
    soloAdmin
} = require("../middleware/authMiddleware");

//   Rutas SOLO para ADMIN

router.get("/", verificarToken, soloAdmin, usuarioController.listar);
router.post("/", verificarToken, soloAdmin, usuarioController.crear);
router.get("/:id", verificarToken, soloAdmin, usuarioController.obtener);
router.put("/:id", verificarToken, soloAdmin, usuarioController.actualizar);
router.delete("/:id", verificarToken, soloAdmin, usuarioController.eliminar);

module.exports = router;
