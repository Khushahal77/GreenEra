const Rental = require('../models/Rental');

// @desc    Create new rental
// @route   POST /api/rentals
// @access  Private
const createRental = async (req, res) => {
  try {
    const { dumpsterSize, dates, deliveryLocation, amount } = req.body;

    if (!dumpsterSize || !dates || !deliveryLocation || !amount) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const rental = new Rental({
      userId: req.user._id,
      dumpsterSize,
      dates,
      deliveryLocation,
      amount
    });

    const createdRental = await rental.save();
    res.status(201).json(createdRental);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user rentals
// @route   GET /api/rentals/my
// @access  Private
const getMyRentals = async (req, res) => {
  try {
    const rentals = await Rental.find({ userId: req.user._id });
    res.json(rentals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createRental, getMyRentals };
