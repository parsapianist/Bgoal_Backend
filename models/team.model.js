module.exports = (sequelize, DataTypes) => {
  const Team = sequelize.define("Team", {
    userId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    players: {
      type: DataTypes.JSONB,
      defaultValue: []
    }
  });

  return Team;
};
