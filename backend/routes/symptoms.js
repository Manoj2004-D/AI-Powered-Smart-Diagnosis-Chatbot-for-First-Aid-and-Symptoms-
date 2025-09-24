const express = require('express');
const router = express.Router();
const symptomsController = require('../controllers/symptomsController');

/**
 * @route   GET /api/symptoms
 * @desc    Get all available symptoms
 * @access  Public
 */
router.get('/', symptomsController.getAllSymptoms);

module.exports = router;
