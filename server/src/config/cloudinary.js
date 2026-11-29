const cloudinary = require('cloudinary').v2;
const config = require('./env');

if (config.cloudinary.url) {
  // Cloudinary automatically parses CLOUDINARY_URL if provided
  cloudinary.config({
    cloudinary_url: config.cloudinary.url,
  });
} else if (config.cloudinary.cloudName) {
  cloudinary.config({
    cloud_name: config.cloudinary.cloudName,
    api_key: config.cloudinary.apiKey,
    api_secret: config.cloudinary.apiSecret,
  });
}

module.exports = cloudinary;

