/**
 * Authentication Routes
 * 
 * Defines all authentication-related endpoints
 * Includes user registration, login, and profile management
 */

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');
const { userValidation } = require('../utils/validation');

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post('/register', 
  userValidation.register,
  authController.register
);

/**
 * @route   POST /api/auth/login
 * @desc    Login user and get JWT token
 * @access  Public
 */
router.post('/login',
  userValidation.login,
  authController.login
);

/**
 * @route   GET /api/auth/profile
 * @desc    Get current user's profile
 * @access  Private
 */
router.get('/profile',
  authenticateToken,
  authController.getProfile
);

module.exports = router;
