// controllers/task.controller.js
const fetch = require('node-fetch'); // اگر node نسخه جدید داری builtin fetch هم کار میده
const { User, UserTask } = require('../models');

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN; // حتما تو .env باید باشه
const CHANNEL_ID = process.env.TELEGRAM_CHANNEL_ID || '-1002591456322'; // یا همون آیدی کانالت که داری

async function checkMembership(req, res) {
  try {
    const { userId } = req.body; // این userId = telegramId (string یا number)
    if (!userId) return res.status(400).json({ message: 'userId لازم است' });

    const url = `https://api.telegram.org/bot${BOT_TOKEN}/getChatMember?chat_id=${encodeURIComponent(CHANNEL_ID)}&user_id=${userId}`;
    const response = await fetch(url);
    const data = await response.json();

    if (!data.ok) return res.json({ member: false, raw: data });

    const status = data.result.status;
    const isMember = ['member', 'administrator', 'creator'].includes(status);
    return res.json({ member: isMember, status });
  } catch (err) {
    console.error('checkMembership error', err);
    return res.status(500).json({ message: 'خطا در بررسی عضویت', error: err.message });
  }
}

async function checkTask(req, res) {
  try {
    const { userId, taskName } = req.body;
    if (!userId || !taskName) return res.status(400).json({ message: 'پارامترهای لازم ارسال نشده' });

    // پیدا کردن یوزر
    const user = await User.findOne({ where: { telegramId: userId } });
    if (!user) return res.status(404).json({ message: 'کاربر یافت نشد' });

    const ut = await UserTask.findOne({ where: { userId: user.id, taskName } });
    const completed = !!(ut && ut.completed);

    return res.json({ completed });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'خطا در checkTask', error: err.message });
  }
}

async function completeTask(req, res) {
  try {
    const { userId, taskName, coins } = req.body;
    if (!userId || !taskName) return res.status(400).json({ message: 'پارامترهای لازم ارسال نشده' });

    const user = await User.findOne({ where: { telegramId: userId } });
    if (!user) return res.status(404).json({ message: 'کاربر یافت نشد' });

    // بررسی اینکه قبلاً انجام نشده باشه
    let ut = await UserTask.findOne({ where: { userId: user.id, taskName } });
    if (ut && ut.completed) return res.json({ message: 'این تسک قبلاً انجام شده', completed: true });

    if (!ut) {
      ut = await UserTask.create({ userId: user.id, taskName, completed: true });
    } else {
      ut.completed = true;
      await ut.save();
    }

    // اضافه کردن سکه
    const add = parseInt(coins || 0);
    user.coins = (user.coins || 0) + add;
    await user.save();

    return res.json({ message: 'تسک تکمیل شد', coins: user.coins });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'خطا در completeTask', error: err.message });
  }
}

module.exports = { checkMembership, checkTask, completeTask };
