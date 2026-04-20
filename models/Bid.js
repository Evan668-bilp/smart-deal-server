const mongoose = require('mongoose');

const bidSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  buyer_image: { type: String },
  buyer_name: { type: String, required: true },
  buyer_contact: { type: String },
  buyer_email: { type: String, required: true },
  bid_price: { type: Number, required: true },
  status: { type: String, default: 'pending', enum: ['pending', 'confirmed'] },
});

module.exports = mongoose.model('Bid', bidSchema);