const express = require('express');
const router = express.Router();
const voteController = require('../controllers/voteController');
const authMiddleware = require('../middleware/auth');

// Route to submit a vote
router.post('/submit', authMiddleware, voteController.submitVote);

// Route to check voting eligibility
router.get('/eligibility', authMiddleware, voteController.checkEligibility);

module.exports = router;