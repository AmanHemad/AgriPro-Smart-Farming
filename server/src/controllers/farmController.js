const Farm = require('../models/Farm');
const AppError = require('../utils/appError');
const { successResponse } = require('../utils/apiResponse');

// POST /api/v1/farms
const createFarm = async (req, res, next) => {
  try {
    const {
      farmName,
      totalAreaAcres,
      soilType,
      soilProperties,
      irrigationSource,
      currentCrops,
      location,
    } = req.body;

    if (!farmName || !totalAreaAcres) {
      return next(new AppError('Please provide farm name and land area in acres.', 400));
    }

    const newFarm = await Farm.create({
      owner: req.user._id,
      farmName,
      totalAreaAcres: parseFloat(totalAreaAcres),
      soilType: soilType || 'Loamy',
      soilProperties: soilProperties || {},
      irrigationSource: irrigationSource || 'Rainfed',
      currentCrops: currentCrops || [],
      location: location || req.user.location,
    });

    return successResponse(res, 201, 'Farm profile created successfully', { farm: newFarm });
  } catch (error) {
    next(error);
  }
};

// GET /api/v1/farms
const getMyFarms = async (req, res, next) => {
  try {
    // If Admin, can view all farms if ?all=true is passed; otherwise user's own
    let query = { owner: req.user._id };
    if (req.user.role === 'Admin' && req.query.all === 'true') {
      query = {};
    }

    const farms = await Farm.find(query).sort({ createdAt: -1 });

    return successResponse(res, 200, 'Farms retrieved successfully', {
      count: farms.length,
      farms,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/v1/farms/:id
const getFarmById = async (req, res, next) => {
  try {
    const farm = await Farm.findById(req.params.id);

    if (!farm) {
      return next(new AppError('Farm not found with that ID.', 404));
    }

    // Verify ownership unless Admin
    if (farm.owner.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
      return next(new AppError('You do not have permission to view this farm.', 403));
    }

    return successResponse(res, 200, 'Farm retrieved successfully', { farm });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/v1/farms/:id
const updateFarm = async (req, res, next) => {
  try {
    let farm = await Farm.findById(req.params.id);

    if (!farm) {
      return next(new AppError('Farm not found with that ID.', 404));
    }

    if (farm.owner.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
      return next(new AppError('You do not have permission to edit this farm.', 403));
    }

    const allowedUpdates = [
      'farmName',
      'totalAreaAcres',
      'soilType',
      'soilProperties',
      'irrigationSource',
      'currentCrops',
      'location',
    ];

    allowedUpdates.forEach((field) => {
      if (req.body[field] !== undefined) {
        farm[field] = req.body[field];
      }
    });

    const updatedFarm = await farm.save();

    return successResponse(res, 200, 'Farm updated successfully', { farm: updatedFarm });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/v1/farms/:id
const deleteFarm = async (req, res, next) => {
  try {
    const farm = await Farm.findById(req.params.id);

    if (!farm) {
      return next(new AppError('Farm not found with that ID.', 404));
    }

    if (farm.owner.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
      return next(new AppError('You do not have permission to delete this farm.', 403));
    }

    await farm.deleteOne();

    return successResponse(res, 200, 'Farm deleted successfully', null);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createFarm,
  getMyFarms,
  getFarmById,
  updateFarm,
  deleteFarm,
};

