const express = require('express');
const cardController = require('../controllers/cardController');

const router = express.Router();

// GET /api/v1/cards/:id?count=5&pdf=false
router.get('/:id', cardController.generateCards);

module.exports = router;