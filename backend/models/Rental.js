const mongoose = require('mongoose');

const rentalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  dumpsterSize: { type: Number, required: true }, // e.g. 10, 20, 30, 40
  dates: {
    start: { type: Date, required: true },
    end: { type: Date, required: true }
  },
  deliveryLocation: { type: String, required: true },
  status: { type: String, enum: ['pending', 'active', 'completed', 'cancelled'], default: 'pending' },
  amount: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Rental', rentalSchema);
