const mongoose = require('mongoose');
const config = require('../config/env');
const { successResponse } = require('../utils/apiResponse');

const getHealthStatus = async (req, res, next) => {
  try {
    const mongoState = mongoose.connection.readyState;
    const mongoStatusMap = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting',
    };

    const healthData = {
      service: 'AgriPro Backend API',
      status: 'healthy',
      version: '1.0.0',
      environment: config.nodeEnv,
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime()),
      database: {
        status: mongoStatusMap[mongoState] || 'unknown',
        connected: mongoState === 1,
      },
      microservices: {
        mlServiceUrl: config.mlServiceUrl,
      },
    };

    return successResponse(res, 200, 'AgriPro Backend service is running', healthData);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getHealthStatus,
};

