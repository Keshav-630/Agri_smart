const Order = require('../models/Order');
const Crop = require('../models/Crop');
const { validationResult } = require('express-validator');

exports.getMarketPrices = async (req, res, next) => {
    try {
        // In a real application, this would fetch data from market APIs
        // or calculate based on recent transactions

        const marketData = [
            {
                crop: 'Tomatoes',
                currentPrice: 45, // per kg
                priceChange: 2.5, // percentage
                trend: 'up', // up, down, stable
                demand: 'high' // high, medium, low
            },
            {
                crop: 'Wheat',
                currentPrice: 25, // per kg
                priceChange: -1.2, // percentage
                trend: 'down',
                demand: 'medium'
            },
            {
                crop: 'Corn',
                currentPrice: 20, // per kg
                priceChange: 0.8, // percentage
                trend: 'up',
                demand: 'high'
            }
        ];

        res.json({
            success: true,
            data: marketData
        });
    } catch (error) {
        next(error);
    }
};

exports.createOrder = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { cropId, quantity, unit, pricePerUnit, deliveryAddress, isGrowToDemand, growToDemandDetails } = req.body;

        const orderData = {
            farmer: req.user.id,
            crop: cropId,
            quantity,
            unit,
            pricePerUnit,
            deliveryAddress
        };

        if (isGrowToDemand) {
            orderData.isGrowToDemand = true;
            orderData.growToDemandDetails = growToDemandDetails;
        }

        const order = await Order.create(orderData);

        await order.populate('crop farmer buyer');

        res.status(201).json({
            success: true,
            data: order
        });
    } catch (error) {
        next(error);
    }
};

exports.getMyOrders = async (req, res, next) => {
    try {
        const { type } = req.query; // 'selling' or 'buying'
        let query = {};

        if (type === 'selling') {
            query.farmer = req.user.id;
        } else if (type === 'buying') {
            query.buyer = req.user.id;
        } else {
            query.$or = [
                { farmer: req.user.id },
                { buyer: req.user.id }
            ];
        }

        const orders = await Order.find(query)
            .populate('crop farmer buyer')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: orders.length,
            data: orders
        });
    } catch (error) {
        next(error);
    }
};

exports.updateOrderStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        // Check if user has permission to update this order
        if (order.farmer.toString() !== req.user.id && order.buyer.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this order'
            });
        }

        order.status = status;
        await order.save();

        await order.populate('crop farmer buyer');

        res.json({
            success: true,
            data: order
        });
    } catch (error) {
        next(error);
    }
};

exports.getGrowToDemandContracts = async (req, res, next) => {
    try {
        const contracts = await Order.find({
            isGrowToDemand: true,
            status: 'pending'
        })
            .populate('crop buyer')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: contracts.length,
            data: contracts
        });
    } catch (error) {
        next(error);
    }
};