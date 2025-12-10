//  APP PRINCIPAL
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
const session = require("express-session"); // ✅ AGREGADO

// Conexión a la base de datos (Sequelize)
const sequelize = require("./config/database");

// Rutas
const authRoutes = require("./routes/authRoutes");
const recursoRoutes = require("./routes/recursoRoutes");
const reservaRoutes = require("./routes/reservaRoutes");
const usuarioRoutes = require("./routes/usuarioRoutes");

const app = express();

//  MIDDLEWARES GLOBALES
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ SESIONES (LO QUE FALTABA)
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 4 // 4 horas
    }
  })
);

//  RUTAS PRINCIPALES API
app.use("/api/auth", authRoutes);
app.use("/api/recursos", recursoRoutes);
app.use("/api/reservas", reservaRoutes);
app.use("/api/usuarios", usuarioRoutes);

// Ruta base para verificar funcionamiento
app.get("/", (req, res) => {
  res.json({
    mensaje: "API de Gestión de Recursos y Reservas funcionando",
    autor: "Sofi (Programación Web 2)"
  });
});

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

app.use((err, req, res, next) => {
  console.error("ERROR GENERAL:", err);
  res.status(500).json({ error: "Error interno del servidor" });
});

//  INICIAR SERVIDOR Y CONECTAR A LA BD
const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
  try {
    await sequelize.authenticate();
    console.log("BD conectada correctamente");

    await sequelize.sync({ alter: true });
    console.log("Modelos sincronizados");

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:3000`);
    });

  } catch (error) {
    console.error("Error iniciando el servidor:", error);
  }
}

iniciarServidor();

module.exports = app;
