// routes/test.routes.js
const express = require('express');
const router = express.Router();

router.get('/ping', (req, res) => {
    res.json({ message: 'پینگ موفق! ارتباط با سرور برقرار است.' });
});

module.exports = router;
