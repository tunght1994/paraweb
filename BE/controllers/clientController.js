const Client = require('../models/Client');
const fs = require('fs');
const path = require('path');

exports.getClients = async (req, res) => {
  try {
    const clients = await Client.find();
    res.status(200).json(clients);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
};

exports.createClient = async (req, res) => {
  const { name } = req.body;
  if (!req.file) return res.status(400).json({ message: 'Vui lòng tải ảnh lên' });
  const imageUrl = `/uploads/${req.file.filename}`;
  try {
    const newClient = new Client({ name, imageUrl });
    await newClient.save();
    res.status(201).json(newClient);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
};

exports.deleteClient = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ message: 'Không tìm thấy' });
    
    const imagePath = path.join(__dirname, '..', client.imageUrl);
    if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    
    await client.deleteOne();
    res.status(200).json({ message: 'Đã xóa thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
};