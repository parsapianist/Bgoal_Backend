const { DataTypes } = require('sequelize');
const sequelize = require('../config/db').sequelize;

const UserTask = sequelize.define('UserTask', {
  taskName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  isCompleted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  tableName: 'UserTasks',
});

module.exports = UserTask;
