const express = require('express');
const { body } = require('express-validator');
const {
    getMarketPrices,
    createOrder,
    getMyOrders,
    updateOrderStatus,
    getGrowToDemandContracts
} = require('../controllers/marketController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/prices', getMarketPrices);
router.get('/contracts/grow-to-demand', getGrowToDemandContracts);

router.post('/orders', protect, [
    body('cropId').notEmpty().withMessage('Crop ID is required'),
    body('quantity').isNumeric().withMessage('Quantity must be a number'),
    body('pricePerUnit').isNumeric().withMessage('Price per unit must be a number')
], createOrder);

router.get('/orders/my-orders', protect, getMyOrders);
router.put('/orders/:id/status', protect, updateOrderStatus);

module.exports = router;