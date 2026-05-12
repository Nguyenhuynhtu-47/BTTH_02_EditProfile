const rateLimit = require('express-rate-limit');

const profileLimiter = rateLimit({

    windowMs: 1 * 60 * 1000,

    max: 5,

    message: {
        message: 'Too many update requests'
    }
});

module.exports = profileLimiter;