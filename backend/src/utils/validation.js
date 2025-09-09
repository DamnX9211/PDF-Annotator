/**
 * Validation Utilities
 * 
 * Express-validator configurations for request validation
 * Includes validation rules for all API endpoints
 */

const { body, param, query } = require('express-validator');

// User validation rules
const userValidation = {
  register: [
    body('name')
      .trim()
      .notEmpty()
      .withMessage('Name is required')
      .isLength({ min: 2, max: 50 })
      .withMessage('Name must be between 2 and 50 characters')
      .matches(/^[a-zA-Z\s]+$/)
      .withMessage('Name can only contain letters and spaces'),

    body('email')
      .trim()
      .notEmpty()
      .withMessage('Email is required')
      .isEmail()
      .withMessage('Please provide a valid email address')
      .normalizeEmail(),

    body('password')
      .notEmpty()
      .withMessage('Password is required')
      .isLength({ min: 6, max: 128 })
      .withMessage('Password must be between 6 and 128 characters')
  ],

  login: [
    body('email')
      .trim()
      .notEmpty()
      .withMessage('Email is required')
      .isEmail()
      .withMessage('Please provide a valid email address')
      .normalizeEmail(),

    body('password')
      .notEmpty()
      .withMessage('Password is required')
  ]
};

// PDF validation rules
const pdfValidation = {
  upload: [
    body('displayName')
      .optional()
      .trim()
      .isLength({ min: 1, max: 100 })
      .withMessage('Display name must be between 1 and 100 characters')
  ],

  update: [
    param('uuid')
      .notEmpty()
      .withMessage('PDF UUID is required'),

    body('displayName')
      .optional()
      .trim()
      .isLength({ min: 1, max: 100 })
      .withMessage('Display name must be between 1 and 100 characters')
  ]
};

// Highlight validation rules
const highlightValidation = {
  create: [
    body('pdfUuid')
      .notEmpty()
      .withMessage('PDF UUID is required'),

    body('selectedText')
      .trim()
      .notEmpty()
      .withMessage('Selected text is required')
      .isLength({ min: 1, max: 5000 })
      .withMessage('Selected text must be between 1 and 5000 characters'),

    body('pageNumber')
      .isInt({ min: 1 })
      .withMessage('Page number must be a positive integer')
  ]
};

module.exports = {
  userValidation,
  pdfValidation,
  highlightValidation
};
