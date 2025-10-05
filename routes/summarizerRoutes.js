const express = require('express');
const summarizerController = require('../controllers/summarizerController');

const router = express.Router();

// GET /api/v1/summarize/:id?style=expert|student&force=true
router.get('/:id', summarizerController.summarisePublication);

// POST /api/v1/summarize
router.post('/', summarizerController.summariseText);

module.exports = router;