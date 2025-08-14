module.exports = (sequelize, DataTypes) => {
  const Task = sequelize.define('Task', {
    userId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    taskName: {
      type: DataTypes.STRING,
      allowNull: false
    }
  });

  return Task;
};
