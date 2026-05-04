const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  paid: { type: Boolean, default: false },
  pdfUrl: { type: String },
  relatedEntityId: { type: mongoose.Schema.Types.ObjectId, required: true }, // Order ID or Rental ID
  entityModel: { type: String, required: true, enum: ['Order', 'Rental'] }
}, { timestamps: true });

module.exports = mongoose.model('Invoice', invoiceSchema);
