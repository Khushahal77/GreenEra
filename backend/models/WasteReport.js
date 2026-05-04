const mongoose = require('mongoose');

const wasteReportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  citizenName: { type: String, required: true },
  location: { type: String, required: true },
  description: { type: String },
  imageUrl: { type: String, required: true },
  status: { type: String, enum: ['pending', 'in-progress', 'resolved'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('WasteReport', wasteReportSchema);
