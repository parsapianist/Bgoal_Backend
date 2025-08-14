module.exports = (sequelize, DataTypes) => {
  const Player = sequelize.define("Player", {
    playerId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    name: {
      type: DataTypes.STRING
    },
    position: {
      type: DataTypes.STRING
    },
    points: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    teamName: {
      type: DataTypes.STRING
    }
  });

  return Player;
};
