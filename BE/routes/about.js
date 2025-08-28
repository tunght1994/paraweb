const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { getAboutContent, updateAboutContent } = require('../controllers/aboutController');
const { protect } = require('../middleware/auth');

router.route('/').get(getAboutContent).put(protect, upload, updateAboutContent);
module.exports = router;