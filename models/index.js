const Usuario = require("./Usuario");
const Recurso = require("./recurso");
const Reserva = require("./Reserva");

// Relaciones
Usuario.hasMany(Reserva, { foreignKey: "usuarioId" });
Reserva.belongsTo(Usuario, { foreignKey: "usuarioId" });

Recurso.hasMany(Reserva, { foreignKey: "recursoId" });
Reserva.belongsTo(Recurso, { foreignKey: "recursoId" });

module.exports = { Usuario, Recurso, Reserva };
