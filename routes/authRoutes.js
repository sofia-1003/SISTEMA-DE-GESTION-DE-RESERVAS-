const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const { verificarToken } = require("../middleware/authMiddleware");

//         RUTAS PÚBLICAS

// Registro
router.post("/register", authController.register);

// Login (genera token)
router.post("/login", authController.login);


//       RUTAS PROTEGIDAS

// Logout (recomendado usar POST con JWT)
router.post("/logout", verificarToken, authController.logout);

module.exports = router;
