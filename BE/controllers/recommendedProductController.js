const RecommendedProduct = require('../models/RecommendedProduct');

exports.getRecommended = async (req, res) => {
  try {
    const products = await RecommendedProduct.find().limit(4);
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
};

exports.addRecommended = async (req, res) => {
  const count = await RecommendedProduct.countDocuments();
  if (count >= 4) {
    return res.status(400).json({ message: 'Đã đạt số lượng sản phẩm đề xuất tối đa (4)' });
  }
  try {
    const newProduct = new RecommendedProduct(req.body);
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
};

exports.removeRecommended = async (req, res) => {
  try {
    const product = await RecommendedProduct.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    await product.deleteOne();
    res.status(200).json({ message: 'Đã xóa khỏi danh sách đề xuất' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server' });
  }
};
