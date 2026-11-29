const express = require('express');
const {
  register,
  login,
  getMe,
  updateProfile,
  getAllUsers,
} = require('../controllers/authController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

// Public auth routes
router.post('/register', register);
router.post('/login', login);

// Protected user routes
router.get('/me', protect, getMe);
router.patch('/update-profile', protect, updateProfile);

// Protected Admin-only routes (Role-based authorization)
router.get('/admin/users', protect, restrictTo('Admin'), getAllUsers);

module.exports = router;
