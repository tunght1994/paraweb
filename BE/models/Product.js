const mongoose = require('mongoose');
const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  images: [{ type: String }],
  colors: [{ name: String, hex: String }],
  details: [String],
}, { timestamps: true });
module.exports = mongoose.model('Product', ProductSchema);