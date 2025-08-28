const About = require('../models/About');
const fs = require('fs');
const path = require('path');

exports.getAboutContent = async (req, res) => {
  try {
    const content = await About.findOne();
    res.status(200).json(content);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
};

exports.updateAboutContent = async (req, res) => {
  try {
    let content = await About.findOne();
    const updateData = req.body;

    if (req.file) {
      if (content && content.imageUrl) {
        const oldImagePath = path.join(__dirname, '..', content.imageUrl);
        if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
      }
      updateData.imageUrl = `/uploads/${req.file.filename}`;
    }

    content = await About.findOneAndUpdate({}, updateData, { new: true, upsert: true });
    res.status(200).json(content);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
};