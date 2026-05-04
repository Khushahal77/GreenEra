const Order = require('../models/Order');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  try {
    const { serviceId, date, amount, address } = req.body;

    if (!serviceId || !date || !amount || !address) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const order = new Order({
      userId: req.user._id,
      serviceId,
      date,
      amount,
      address
    });

    const createdOrder = await order.save();
    
    // Notify via socket
    req.io.emit('new_order', createdOrder);
    
    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user orders
// @route   GET /api/orders/my
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).populate('serviceId', 'name type');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, getMyOrders };
