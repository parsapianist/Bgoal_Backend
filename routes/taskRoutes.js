const express = require('express');
const router = express.Router();
const { completeJoinTask } = require('../controllers/task.controller');

router.post('/join', completeJoinTask);

module.exports = router;
