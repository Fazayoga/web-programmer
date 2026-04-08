const rateLimit = require('express-rate-limit');

const loginRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many login attempts. Please wait 1 minute before trying again.' },
  skip: () => process.env.NODE_ENV === 'test',
});

module.exports = { loginRateLimiter };
