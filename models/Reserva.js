const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Usuario = require("./Usuario");
const Recurso = require("./recurso");

const Reserva = sequelize.define("Reserva", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  fechaInicio: {
    type: DataTypes.DATE,
    allowNull: false
  },

  fechaFin: {
    type: DataTypes.DATE,
    allowNull: false
  },

  estado: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "pendiente"
  }

}, {
  tableName: "reservas",
  timestamps: true
});

// Relaciones
Reserva.belongsTo(Usuario, { foreignKey: "usuarioId" });
Reserva.belongsTo(Recurso, { foreignKey: "recursoId" });

Usuario.hasMany(Reserva, { foreignKey: "usuarioId" });
Recurso.hasMany(Reserva, { foreignKey: "recursoId" });

module.exports = Reserva;
