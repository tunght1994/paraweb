const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { getSlides, createSlide, deleteSlide } = require('../controllers/heroSlideController');
const { protect } = require('../middleware/auth');

router.route('/').get(getSlides).post(protect, upload, createSlide);
router.route('/:id').delete(protect, deleteSlide);
module.exports = router;