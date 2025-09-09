/**
 * PDF Routes
 */

const express = require('express');
const router = express.Router();
const pdfController = require('../controllers/pdfController');
const { authenticateToken } = require('../middleware/auth');
const { upload, handleMulterError } = require('../utils/upload');
const { pdfValidation } = require('../utils/validation');

router.post('/upload',
  authenticateToken,
  upload.single('pdf'),
  handleMulterError,
  pdfValidation.upload,
  pdfController.uploadPDF
);

router.get('/',
  authenticateToken,
  pdfController.getPDFs
);

router.get('/:uuid',
  authenticateToken,
  pdfController.getPDFByUUID
);

module.exports = router;
