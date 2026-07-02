const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 4,
  message: { error: { message: "Too many attempts, try later" } },
});

module.exports = loginLimiter;
