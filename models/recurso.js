const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Recurso = sequelize.define("recurso", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },

  tipo: {
    type: DataTypes.STRING,  // ej: "sala", "equipo", "vehiculo"
    allowNull: false
  },

  descripcion: {
    type: DataTypes.TEXT,
    allowNull: true
  },

  estado: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "disponible", // disponible | reservado | mantenimiento
  },

  capacidad: {
    type: DataTypes.INTEGER,
    allowNull: true, // ej: número de personas si es una sala
  }

}, {
  tableName: "Recursos",
  timestamps: true,
});

module.exports = Recurso;
