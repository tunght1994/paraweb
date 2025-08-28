const Post = require('../models/Post');
const fs = require('fs');
const path = require('path');

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error });
  }
};

exports.getPostById = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ message: 'Không tìm thấy bài viết' });
        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi server', error });
    }
};

exports.createPost = async (req, res) => {
  const { title, content } = req.body;
  if (!req.file) return res.status(400).json({ message: 'Vui lòng tải lên một hình ảnh' });
  const imageUrl = `/uploads/${req.file.filename}`;
  try {
    const newPost = new Post({ title, content, imageUrl });
    await newPost.save();
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Không tìm thấy bài viết' });
    post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;
    if (req.file) {
      const oldImagePath = path.join(__dirname, '..', post.imageUrl);
      if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
      post.imageUrl = `/uploads/${req.file.filename}`;
    }
    const updatedPost = await post.save();
    res.status(200).json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Không tìm thấy bài viết' });
    const imagePath = path.join(__dirname, '..', post.imageUrl);
    if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    await post.deleteOne();
    res.status(200).json({ message: 'Bài viết đã được xóa thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error });
  }
};