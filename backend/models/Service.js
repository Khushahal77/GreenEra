const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true }, // e.g. 'trash', 'recycling', 'bulk'
  pricing: { type: Number, required: true },
  frequency: { type: String, default: 'one-time' }, // e.g. 'weekly', 'bi-weekly', 'one-time'
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
