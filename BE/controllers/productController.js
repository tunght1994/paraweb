const Product = require('../models/Product');
const fs = require('fs');
const path = require('path');

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error });
  }
};

exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi server', error });
    }
};

exports.createProduct = async (req, res) => {
  const { name, description } = req.body;
  if (!req.file) {
    return res.status(400).json({ message: 'Vui lòng tải lên một hình ảnh' });
  }
  const imageUrl = `/uploads/${req.file.filename}`;
  try {
    const newProduct = new Product({ name, description, images: [imageUrl] });
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });

    product.name = req.body.name || product.name;
    product.description = req.body.description || product.description;

    if (req.file) {
      if (product.images && product.images.length > 0) {
        const oldImagePath = path.join(__dirname, '..', product.images[0]);
        if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
      }
      product.images = [`/uploads/${req.file.filename}`];
    }
    const updatedProduct = await product.save();
    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });

    if (product.images && product.images.length > 0) {
      const imagePath = path.join(__dirname, '..', product.images[0]);
      if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    }
    
    await product.deleteOne();
    res.status(200).json({ message: 'Sản phẩm đã được xóa thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error });
  }
};