const express = require('express');
const router = express.Router();
const { getRecommended, addRecommended, removeRecommended } = require('../controllers/recommendedProductController');
const { protect } = require('../middleware/auth');

router.route('/').get(getRecommended).post(protect, addRecommended);
router.route('/:id').delete(protect, removeRecommended);
module.exports = router;