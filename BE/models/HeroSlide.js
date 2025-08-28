const mongoose = require('mongoose');
const HeroSlideSchema = new mongoose.Schema({
  text: { type: String, required: true },
  author: { type: String, required: true },
  imageUrl: { type: String, required: true },
}, { timestamps: true });
module.exports = mongoose.model('HeroSlide', HeroSlideSchema);