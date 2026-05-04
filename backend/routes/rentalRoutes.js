const express = require('express');
const router = express.Router();
const { createRental, getMyRentals } = require('../controllers/rentalController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, createRental);
router.route('/my').get(protect, getMyRentals);

module.exports = router;
