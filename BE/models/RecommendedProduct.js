const mongoose = require('mongoose');
const RecommendedProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  imageUrl: { type: String, required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true }
}, { timestamps: true });
module.exports = mongoose.model('RecommendedProduct', RecommendedProductSchema);