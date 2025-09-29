const express = require('express');
const {
    detectPest,
    getAllPests,
    getPest,
    createPest,
    getPestsByCrop,
    uploadPestImages
} = require('../controllers/pestController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/detect', protect, uploadPestImages, detectPest);
router.get('/', getAllPests);
router.get('/:id', getPest);
router.get('/crop/:cropId', getPestsByCrop);

// Admin routes
router.post('/', protect, authorize('admin'), createPest);

module.exports = router;