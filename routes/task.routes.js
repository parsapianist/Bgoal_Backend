const express = require('express');
const router = express.Router();
const { Task } = require('../models');

// POST /api/tasks/complete
router.post('/complete', async (req, res) => {
  try {
    const { userId, taskName } = req.body;

    // بررسی اینکه قبلاً انجام شده یا نه
    const existing = await Task.findOne({ where: { userId, taskName } });
    if (existing) {
      return res.status(400).json({ message: 'قبلاً انجام شده' });
    }

    await Task.create({ userId, taskName });
    res.json({ message: 'Task completed and saved.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

module.exports = router;
