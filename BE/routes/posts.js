const express = require('express');
const router = express.Router();
const { getAllPosts, createPost, updatePost, deletePost, getPostById } = require('../controllers/postController');
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');

router.route('/').get(getAllPosts).post(protect, upload, createPost);
router.route('/:id').get(getPostById).put(protect, upload, updatePost).delete(protect, deletePost);
module.exports = router;