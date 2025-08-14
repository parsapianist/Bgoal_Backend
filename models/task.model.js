module.exports = (sequelize, DataTypes) => {
  const Task = sequelize.define("Task", {
    userId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    taskKey: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    completed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  });

  return Task;
};
