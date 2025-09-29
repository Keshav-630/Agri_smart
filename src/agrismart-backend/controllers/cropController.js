const Crop = require('../models/Crop');
const { validationResult } = require('express-validator');

exports.getRecommendedCrops = async (req, res, next) => {
    try {
        const { region, soilpH } = req.query;
        const userId = req.user.id;

        let query = {};

        if (region) {
            query.regions = region;
        }

        if (soilpH) {
            query['idealConditions.soilpH.min'] = { $lte: parseFloat(soilpH) };
            query['idealConditions.soilpH.max'] = { $gte: parseFloat(soilpH) };
        }

        const crops = await Crop.find(query).populate('commonPests');

        // In a real application, we would use more sophisticated algorithms
        // to match crops based on multiple soil parameters and regional data

        res.json({
            success: true,
            count: crops.length,
            data: crops
        });
    } catch (error) {
        next(error);
    }
};

exports.getAllCrops = async (req, res, next) => {
    try {
        const crops = await Crop.find().populate('commonPests');

        res.json({
            success: true,
            count: crops.length,
            data: crops
        });
    } catch (error) {
        next(error);
    }
};

exports.getCrop = async (req, res, next) => {
    try {
        const crop = await Crop.findById(req.params.id).populate('commonPests');

        if (!crop) {
            return res.status(404).json({
                success: false,
                message: 'Crop not found'
            });
        }

        res.json({
            success: true,
            data: crop
        });
    } catch (error) {
        next(error);
    }
};

exports.createCrop = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const crop = await Crop.create(req.body);

        res.status(201).json({
            success: true,
            data: crop
        });
    } catch (error) {
        next(error);
    }
};

exports.updateCrop = async (req, res, next) => {
    try {
        const crop = await Crop.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        if (!crop) {
            return res.status(404).json({
                success: false,
                message: 'Crop not found'
            });
        }

        res.json({
            success: true,
            data: crop
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteCrop = async (req, res, next) => {
    try {
        const crop = await Crop.findByIdAndDelete(req.params.id);

        if (!crop) {
            return res.status(404).json({
                success: false,
                message: 'Crop not found'
            });
        }

        res.json({
            success: true,
            message: 'Crop deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};