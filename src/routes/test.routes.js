const express = require("express");
const rateLimiter = require("../middleware/rateLimiter");

const router = express.Router();

// Public route
router.get(
  "/public",
  rateLimiter(5, 60 * 1000),
  (req, res) => {
    res.json({ message: "Public API success ✅" });
  }
);

// Secure route (stricter limit)
router.get(
  "/secure",
  rateLimiter(3, 60 * 1000),
  (req, res) => {
    res.json({ message: "Secure API success 🔐" });
  }
);

module.exports = router;
