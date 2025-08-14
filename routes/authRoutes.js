// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { registerUser } = require('../controllers/auth.controller');

// مسیر ثبت‌نام یا ورود (هر دو رو هندل می‌کنه)
router.post('/register', registerUser);
router.post('/login', registerUser);

module.exports = router;
