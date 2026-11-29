const express = require('express');
const {
  createFarm,
  getMyFarms,
  getFarmById,
  updateFarm,
  deleteFarm,
} = require('../controllers/farmController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// All farm routes require authentication
router.use(protect);

router.route('/')
  .post(createFarm)
  .get(getMyFarms);

router.route('/:id')
  .get(getFarmById)
  .patch(updateFarm)
  .delete(deleteFarm);

module.exports = router;

