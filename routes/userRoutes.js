const express = require('express');
const router = express.Router();
const { User } = require('../models');

// ثبت‌نام یا دریافت اطلاعات کاربر
router.post('/register', async (req, res) => {
  try {
    const { telegramId, username } = req.body;

    if (!telegramId) return res.status(400).json({ error: 'شناسه تلگرام ضروری است' });

    let user = await User.findOne({ where: { telegramId } });

    if (!user) {
      user = await User.create({ telegramId, username });
    }

    res.json({ message: 'ثبت‌نام موفقیت‌آمیز بود', user });
  } catch (err) {
    console.error('❌ خطا در ثبت‌نام:', err);
    res.status(500).json({ error: 'خطای داخلی سرور' });
  }
});

module.exports = router;
