const mongoose = require('mongoose');

const predictionHistorySchema = new mongoose.Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Prediction must be associated with a user'],
      index: true,
    },
    farm: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Farm',
      default: null,
    },
    predictionType: {
      type: String,
      required: true,
      enum: [
        'CROP_RECOMMENDATION',
        'DISEASE_DETECTION',
        'PREVENTIVE_DISEASE_ALERT',
        'DISEASE_ADVISORY',
        'GROWTH_MONITORING',
        'YIELD_PREDICTION',
        'MARKET_PRICE_PREDICTION',
      ],
      index: true,
    },
    // Input parameters provided for prediction
    inputs: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    // Direct result from ML service or Agentic system
    results: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    // Media attachment if leaf image was uploaded
    imageUrl: {
      type: String,
      default: null,
    },
    cloudinaryPublicId: {
      type: String,
      default: null,
    },
    // Model metadata
    modelVersion: {
      type: String,
      default: 'v1.0.0',
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('PredictionHistory', predictionHistorySchema);

