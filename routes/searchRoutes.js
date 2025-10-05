const express = require("express");
const searchController = require("../controllers/searchController");
const authController = require("../controllers/authController");

const router = express.Router();

// GET /api/v1/search?q=...&limit=10&year=YYYY&own=true
// Authentication is optional but required when filtering on own resources.
router.get("/", searchController.search);

module.exports = router;
