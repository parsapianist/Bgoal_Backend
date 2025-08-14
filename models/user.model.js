module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("User", {
    telegramId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    username: {
      type: DataTypes.STRING,
    },
    coins: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    }
  });

  return User;
};
