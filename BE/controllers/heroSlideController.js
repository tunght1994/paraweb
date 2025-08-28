const HeroSlide = require('../models/HeroSlide');
const fs = require('fs');
const path = require('path');

exports.getSlides = async (req, res) => {
  try {
    const slides = await HeroSlide.find();
    res.status(200).json(slides);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
};

exports.createSlide = async (req, res) => {
  const { text, author } = req.body;
  if (!req.file) return res.status(400).json({ message: 'Vui lòng tải ảnh lên' });
  const imageUrl = `/uploads/${req.file.filename}`;
  try {
    const newSlide = new HeroSlide({ text, author, imageUrl });
    await newSlide.save();
    res.status(201).json(newSlide);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
};

exports.deleteSlide = async (req, res) => {
  try {
    const slide = await HeroSlide.findById(req.params.id);
    if (!slide) return res.status(404).json({ message: 'Không tìm thấy slide' });
    
    const imagePath = path.join(__dirname, '..', slide.imageUrl);
    if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    
    await slide.deleteOne();
    res.status(200).json({ message: 'Slide đã được xóa' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
};