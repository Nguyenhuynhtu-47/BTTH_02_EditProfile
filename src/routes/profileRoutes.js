const express = require("express");

const router = express.Router();

const authMiddleware =
    require("../middlewares/authMiddleware");

const profileLimiter =
    require("../middlewares/rateLimitMiddleware");

const {
    updateProfile
} = require("../controllers/profileController");

const updateProfileValidator =
    require("../validators/profileValidator");

router.put(
    "/profile",
    profileLimiter,
    authMiddleware,
    updateProfileValidator,
    updateProfile
);

module.exports = router;