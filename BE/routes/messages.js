const express = require('express');
const router = express.Router();
const { createMessage, getAllMessages, deleteMessage } = require('../controllers/messageController');
const { protect } = require('../middleware/auth');

// createMessage là public để khách hàng có thể gửi
router.route('/').get(protect, getAllMessages).post(createMessage); 
router.route('/:id').delete(protect, deleteMessage);
module.exports = router;