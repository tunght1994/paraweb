const Certification = require('../models/Certification');
const fs = require('fs');
const path = require('path');

exports.getCertifications = async (req, res) => {
  try {
    const certifications = await Certification.find();
    res.status(200).json(certifications);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
};

exports.createCertification = async (req, res) => {
  const { name } = req.body;
  if (!req.file) return res.status(400).json({ message: 'Vui lòng tải ảnh lên' });
  const imageUrl = `/uploads/${req.file.filename}`;
  try {
    const newCertification = new Certification({ name, imageUrl });
    await newCertification.save();
    res.status(201).json(newCertification);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
};

exports.deleteCertification = async (req, res) => {
  try {
    const certification = await Certification.findById(req.params.id);
    if (!certification) return res.status(404).json({ message: 'Không tìm thấy' });
    
    const imagePath = path.join(__dirname, '..', certification.imageUrl);
    if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    
    await certification.deleteOne();
    res.status(200).json({ message: 'Đã xóa thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
};