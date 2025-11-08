const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/auth');

// Route to view registered students
router.get('/students', authMiddleware, adminController.viewRegisteredStudents);

// Route to manage candidates
router.post('/candidates', authMiddleware, adminController.manageCandidates);

// Route to announce election results
router.get('/results', authMiddleware, adminController.announceResults);

module.exports = router;