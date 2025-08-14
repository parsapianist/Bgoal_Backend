// بالای app.js یا index.js
require('dotenv').config();
console.log('🔐 TELEGRAM_BOT_TOKEN loaded?', !!process.env.TELEGRAM_BOT_TOKEN);
console.log('📢 TELEGRAM_CHANNEL_ID loaded?', !!process.env.TELEGRAM_CHANNEL_ID);

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const app = express();

// Load env variables
dotenv.config();

// Middleware
app.use(cors());
app.use(express.json());

// Database
const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
  host: process.env.DB_HOST,
  dialect: 'postgres',
  port: process.env.DB_PORT,
  logging: false,
});

// Models
const db = {};
db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.User = require('./models/user.model')(sequelize, DataTypes);
db.Task = require('./models/task.model')(sequelize, DataTypes);
db.Team = require('./models/team.model')(sequelize, DataTypes);
db.Player = require('./models/player.model')(sequelize, DataTypes);

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

// ✅ اضافه‌کردن route تست اتصال فرانت به بک‌اند
app.get('/api/ping', (req, res) => {
  res.json({ message: 'پینگ موفق! ارتباط با سرور برقرار است.' });
});

// روت تست ساده قبلی
app.get('/', (req, res) => {
  res.send('🟢 Bgoal API is working!');
});

// Sync database and start server
const PORT = process.env.PORT || 3001;
sequelize.sync({ alter: true }).then(() => {
  console.log('🟢 Database synced!');
  app.listen(PORT, () => {
    console.log(`🟢 Server running on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('🔴 Error syncing database:', err);
});
