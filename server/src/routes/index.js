const express = require('express');
const healthRoutes = require('./healthRoutes');
const authRoutes = require('./authRoutes');
const farmRoutes = require('./farmRoutes');

const router = express.Router();

// Health check
router.use('/health', healthRoutes);

// Authentication & Farmer profile
router.use('/auth', authRoutes);

// Farm plot management
router.use('/farms', farmRoutes);

// Predictions placeholder for future ML phases
router.use('/predictions', (req, res) => {
  res.status(501).json({
    status: 'info',
    message: 'Prediction module endpoints will be activated incrementally per model integration phase.',
  });
});

module.exports = router;
