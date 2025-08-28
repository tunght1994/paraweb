const mongoose = require('mongoose');
const AboutSchema = new mongoose.Schema({
  storyTitle: { type: String, required: true },
  storyP1: { type: String, required: true },
  storyP2: { type: String, required: true },
  visionMissionTitle: { type: String, required: true },
  visionMissionP1: { type: String, required: true },
  imageUrl: { type: String, required: true }
});
module.exports = mongoose.model('About', AboutSchema);