
'use strict';
// middleware/rateLimiter.js

const rateLimit = require('express-rate-limit');

const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes

  max: 5, // Maximum 5 attempts per IP

  standardHeaders: true,
  legacyHeaders: false,

  skipSuccessfulRequests: true,

  message: {
    error: 'Too many login attempts. Please try again later.'
  }
});

// Redis store:
// In a multi-instance deployment, we can use rate-limit-redis
// with a shared Redis database instead of the default in-memory store.
// The in-memory store keeps separate request counts in each server instance.
// Therefore, requests distributed by a load balancer could bypass the
// intended limit. Redis provides shared counters across all instances.

module.exports = rateLimiter;
