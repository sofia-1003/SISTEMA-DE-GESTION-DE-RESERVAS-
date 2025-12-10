module.exports = (sequelize, DataTypes) => {
  const TipoRecurso = sequelize.define('TipoRecurso', {
    nombre: { type: DataTypes.STRING, allowNull: false },
    descripcion: { type: DataTypes.TEXT }
  }, {});
  TipoRecurso.associate = (models) => {
    TipoRecurso.hasMany(models.Recurso, { foreignKey: 'tipoId' });
  };
  return TipoRecurso;
};
