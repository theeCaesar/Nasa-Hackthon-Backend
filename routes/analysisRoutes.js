const express = require('express');
const analysisController = require('../controllers/analysisController');

const router = express.Router();

// GET /api/v1/analysis/stats
router.get('/stats', analysisController.getStats);

module.exports = router;