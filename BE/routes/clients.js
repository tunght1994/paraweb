const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { getClients, createClient, deleteClient } = require('../controllers/clientController');
const { protect } = require('../middleware/auth');

router.route('/').get(getClients).post(protect, upload, createClient);
router.route('/:id').delete(protect, deleteClient);
module.exports = router;