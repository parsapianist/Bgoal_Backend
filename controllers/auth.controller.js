// controllers/auth.controller.js
const { User } = require('../models');

exports.registerUser = async (req, res) => {
    try {
        const { telegramId, username } = req.body;

        if (!telegramId) {
            return res.status(400).json({ message: 'telegramId لازم است' });
        }

        // پیدا کردن کاربر بر اساس telegramId
        let user = await User.findOne({ where: { telegramId } });

        if (!user) {
            // اگر نبود: بساز
            user = await User.create({
                telegramId,
                username: username || 'بدون‌نام',
                coins: 0
            });
            return res.status(201).json({ message: 'کاربر ایجاد شد', user });
        } else {
            // اگر هست: آپدیت کن
            user.username = username || user.username;
            await user.save();
            return res.status(200).json({ message: 'کاربر به‌روز شد', user });
        }
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: 'خطا در ثبت‌نام',
            error: err.message
        });
    }
};
