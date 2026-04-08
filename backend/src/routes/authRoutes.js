const express = require('express');
const router = express.Router();
const { login, getMe, logout } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const { loginRateLimiter } = require('../middleware/rateLimiter');

router.post('/login', loginRateLimiter, login);
router.post('/logout', logout);
router.get('/me', authMiddleware, getMe);

module.exports = router;
