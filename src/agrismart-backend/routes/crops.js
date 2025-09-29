const express = require('express');
const {
    getRecommendedCrops,
    getAllCrops,
    getCrop,
    createCrop,
    updateCrop,
    deleteCrop
} = require('../controllers/cropController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/recommended', protect, getRecommendedCrops);
router.get('/', getAllCrops);
router.get('/:id', getCrop);

// Admin routes
router.post('/', protect, authorize('admin'), createCrop);
router.put('/:id', protect, authorize('admin'), updateCrop);
router.delete('/:id', protect, authorize('admin'), deleteCrop);

module.exports = router;