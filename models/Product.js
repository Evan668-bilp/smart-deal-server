const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price_min: { type: Number, required: true },
  price_max: { type: Number, required: true },
  email: { type: String, required: true },           // seller email
  category: { type: String, required: true },
  created_at: { type: Date, default: Date.now },
  image: { type: String },
  status: { type: String, default: 'pending', enum: ['pending', 'sold'] },
  location: { type: String },
  seller_image: { type: String },
  seller_name: { type: String },
  condition: { type: String },
  usage: { type: String },
  description: { type: String },
  seller_contact: { type: String },
});

module.exports = mongoose.model('Product', productSchema);