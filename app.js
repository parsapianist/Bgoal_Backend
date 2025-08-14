const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;
require('dotenv').config();
const sequelize = require('./config/database');
const User = require('./models/User');

app.use(express.json());

// تست اتصال دیتابیس
sequelize.sync({ force: false })
  .then(() => {
    console.log('🟢 Database connected and models synced!');
  })
  .catch((err) => {
    console.error('🔴 Failed to connect to DB:', err);
  });

app.get('/', (req, res) => {
  res.send('Bgoal Backend is running!');
});

app.listen(PORT, () => {
  console.log(`🟢 Server running on http://localhost:${PORT}`);
});

