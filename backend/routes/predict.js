const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const predictController = require('../controllers/predictController');

/**
 * @route   POST /api/predict
 * @desc    Predict diseases based on symptoms
 * @access  Public
 */
router.post('/', [
  // Validate input
  body('symptoms').isArray({ min: 1 }).withMessage('At least one symptom is required'),
], (req, res, next) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}, predictController.predictDisease);

module.exports = router;
