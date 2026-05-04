const express = require('express');
const router = express.Router();
const { getServices, createService, checkAvailability } = require('../controllers/serviceController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/').get(getServices).post(protect, authorize('admin'), createService);
router.post('/check', checkAvailability);

module.exports = router;
