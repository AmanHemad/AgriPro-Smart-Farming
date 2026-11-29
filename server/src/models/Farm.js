const mongoose = require('mongoose');

const farmSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Farm must belong to a farmer'],
      index: true,
    },
    farmName: {
      type: String,
      required: [true, 'Farm name is required'],
      trim: true,
      maxlength: [120, 'Farm name cannot exceed 120 characters'],
    },
    totalAreaAcres: {
      type: Number,
      required: [true, 'Farm area in acres is required'],
      min: [0.1, 'Farm area must be greater than 0'],
    },
    soilType: {
      type: String,
      enum: ['Alluvial', 'Black', 'Red', 'Laterite', 'Sandy', 'Clayey', 'Loamy', 'Other'],
      default: 'Loamy',
    },
    soilProperties: {
      nitrogen: { type: Number, default: null }, // N in kg/ha
      phosphorus: { type: Number, default: null }, // P in kg/ha
      potassium: { type: Number, default: null }, // K in kg/ha
      pH: { type: Number, default: null, min: 0, max: 14 },
      organicCarbonPercent: { type: Number, default: null },
    },
    irrigationSource: {
      type: String,
      enum: ['Rainfed', 'Borewell', 'Canal', 'Drip', 'Sprinkler', 'Mixed', 'Other'],
      default: 'Rainfed',
    },
    currentCrops: [
      {
        cropName: { type: String, trim: true },
        variety: { type: String, trim: true, default: '' },
        sowingDate: { type: Date, default: null },
        areaAcres: { type: Number, default: 0 },
        growthStage: {
          type: String,
          enum: ['Sowing', 'Germination', 'Vegetative', 'Flowering', 'Maturity', 'Harvesting'],
          default: 'Vegetative',
        },
      },
    ],
    location: {
      address: { type: String, trim: true, default: '' },
      district: { type: String, trim: true, default: '' },
      state: { type: String, trim: true, default: '' },
      pincode: { type: String, trim: true, default: '' },
      coordinates: {
        latitude: { type: Number, default: null },
        longitude: { type: Number, default: null },
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Farm', farmSchema);

