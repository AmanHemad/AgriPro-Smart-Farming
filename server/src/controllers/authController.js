const jwt = require('jsonwebtoken');
const config = require('../config/env');
const User = require('../models/User');
const Farm = require('../models/Farm');
const AppError = require('../utils/appError');
const { successResponse } = require('../utils/apiResponse');

// Generate JWT token
const signToken = (id) => {
  return jwt.sign({ id }, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  });
};

// POST /api/v1/auth/register
const register = async (req, res, next) => {
  try {
    const {
      name,
      email,
      phoneNumber,
      password,
      role, // Optional: 'Farmer' (default) or 'Admin'
      state,
      district,
      village,
      pincode,
      preferredLanguage,
      // Optional initial farm particulars from registration form
      farmName,
      totalAreaAcres,
      soilType,
      primaryCrop,
    } = req.body;

    if (!name || !email || !password) {
      return next(new AppError('Please provide full name, email address, and password.', 400));
    }

    if (password.length < 6) {
      return next(new AppError('Password must be at least 6 characters long.', 400));
    }

    // Check if email already registered
    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return next(new AppError('An account with this email address already exists.', 409));
    }

    // Assign role (defaults to Farmer, only allow Admin if explicitly permitted)
    const userRole = role === 'Admin' ? 'Admin' : 'Farmer';

    // Create User
    const newUser = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phoneNumber: phoneNumber || '',
      password,
      role: userRole,
      preferredLanguage: preferredLanguage || 'en',
      location: {
        state: state || '',
        district: district || '',
        village: village || '',
        pincode: pincode || '',
      },
    });

    // Create an initial Farm record if farm particulars were provided (or default plot)
    let initialFarm = null;
    if (userRole === 'Farmer') {
      const farmAcres = parseFloat(totalAreaAcres) || 2.5;
      initialFarm = await Farm.create({
        owner: newUser._id,
        farmName: farmName || `${newUser.name.split(' ')[0]}'s Primary Farm`,
        totalAreaAcres: farmAcres,
        soilType: soilType || 'Loamy',
        location: {
          state: state || '',
          district: district || '',
          village: village || '',
          pincode: pincode || '',
        },
        currentCrops: primaryCrop
          ? [
              {
                cropName: primaryCrop,
                sowingDate: new Date(),
                areaAcres: farmAcres,
                growthStage: 'Vegetative',
              },
            ]
          : [],
      });
    }

    const token = signToken(newUser._id);
    newUser.password = undefined;

    return successResponse(res, 201, 'User registered successfully', {
      token,
      user: newUser,
      farm: initialFarm,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/v1/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new AppError('Please provide your email address and password.', 400));
    }

    // Find user and explicitly select password hash
    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
      return next(new AppError('Incorrect email or password.', 401));
    }

    if (!user.isActive) {
      return next(new AppError('Your account has been deactivated. Please contact support.', 403));
    }

    // Find farmer's primary farm
    const farm = await Farm.findOne({ owner: user._id });

    const token = signToken(user._id);
    user.password = undefined;

    return successResponse(res, 200, 'Logged in successfully', {
      token,
      user,
      farm,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/v1/auth/me
const getMe = async (req, res, next) => {
  try {
    const farm = await Farm.findOne({ owner: req.user._id });

    return successResponse(res, 200, 'Profile retrieved', {
      user: req.user,
      farm,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/v1/auth/update-profile
const updateProfile = async (req, res, next) => {
  try {
    const { name, phoneNumber, preferredLanguage, location } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        ...(name && { name: name.trim() }),
        ...(phoneNumber !== undefined && { phoneNumber: phoneNumber.trim() }),
        ...(preferredLanguage && { preferredLanguage }),
        ...(location && { location }),
      },
      { new: true, runValidators: true }
    );

    return successResponse(res, 200, 'Profile updated successfully', {
      user: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/v1/auth/admin/users (Admin-only endpoint)
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });

    return successResponse(res, 200, 'All users retrieved successfully (Admin view)', {
      count: users.length,
      users,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  getAllUsers,
};
