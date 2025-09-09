/**
 * Highlight Routes
 */

const express = require('express');
const router = express.Router();
const highlightController = require('../controllers/highlightController');
const { authenticateToken } = require('../middleware/auth');
const { highlightValidation } = require('../utils/validation');

router.post('/',
  authenticateToken,
  highlightValidation.create,
  highlightController.createHighlight
);

router.get('/pdf/:uuid',
  authenticateToken,
  highlightController.getHighlightsByPDF
);

module.exports = router;
