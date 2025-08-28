const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { getCertifications, createCertification, deleteCertification } = require('../controllers/certificationController');
const { protect } = require('../middleware/auth');

router.route('/').get(getCertifications).post(protect, upload, createCertification);
router.route('/:id').delete(protect, deleteCertification);
module.exports = router;