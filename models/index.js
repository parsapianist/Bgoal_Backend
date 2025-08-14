const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    port: process.env.DB_PORT,
    logging: false,
  }
);

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = require('./user.model')(sequelize, DataTypes);
db.Task = require('./task.model')(sequelize, DataTypes);
db.Team = require('./team.model')(sequelize, DataTypes);
db.Player = require('./player.model')(sequelize, DataTypes);

// اینجا اگه نیاز به ارتباط بین مدل‌ها داری تعریف کن
// مثلا: db.Team.hasMany(db.Player);

module.exports = db;
