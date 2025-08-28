const express = require('express');
const router = express.Router();
const { getAllProducts, createProduct, updateProduct, deleteProduct, getProductById } = require('../controllers/productController');
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth'); // Mới

router.route('/').get(getAllProducts).post(protect, upload, createProduct); // Bảo vệ route
router.route('/:id').get(getProductById).put(protect, upload, updateProduct).delete(protect, deleteProduct); // Bảo vệ routes
module.exports = router;