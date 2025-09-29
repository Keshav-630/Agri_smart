const Pest = require('../models/Pest');
const { validationResult } = require('express-validator');
const multer = require('multer');
const path = require('path');

// Configure multer for image uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/pests/');
    },
    filename: function (req, file, cb) {
        cb(null, `pest-${Date.now()}${path.extname(file.originalname)}`);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 1000000 }, // 1MB limit
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    }
}).array('images', 5); // Allow up to 5 images

function checkFileType(file, cb) {
    const filetypes = /jpeg|jpg|png|gif/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb('Error: Images only!');
    }
}

exports.uploadPestImages = (req, res, next) => {
    upload(req, res, (err) => {
        if (err) {
            return res.status(400).json({
                success: false,
                message: err
            });
        }
        next();
    });
};

exports.detectPest = async (req, res, next) => {
    try {
        // In a real application, this would use machine learning/AI
        // to analyze the uploaded images and identify pests

        // For now, we'll simulate detection with a simple example
        const imagePaths = req.files.map(file => `/uploads/pests/${file.filename}`);

        // Simulate AI processing delay
        setTimeout(() => {
            // This would be replaced with actual AI model results
            const detectedPests = [
                {
                    pestId: '507f1f77bcf86cd799439011', // Example ID
                    name: 'Tomato Hornworm',
                    confidence: 0.87,
                    treatments: [
                        'Handpick worms from plants',
                        'Use Bacillus thuringiensis (Bt)',
                        'Apply spinosad-based insecticide'
                    ]
                }
            ];

            res.json({
                success: true,
                data: {
                    imagePaths,
                    detectedPests
                }
            });
        }, 2000);
    } catch (error) {
        next(error);
    }
};

exports.getAllPests = async (req, res, next) => {
    try {
        const pests = await Pest.find().populate('affectedCrops');

        res.json({
            success: true,
            count: pests.length,
            data: pests
        });
    } catch (error) {
        next(error);
    }
};

exports.getPest = async (req, res, next) => {
    try {
        const pest = await Pest.findById(req.params.id).populate('affectedCrops');

        if (!pest) {
            return res.status(404).json({
                success: false,
                message: 'Pest not found'
            });
        }

        res.json({
            success: true,
            data: pest
        });
    } catch (error) {
        next(error);
    }
};

exports.createPest = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const pest = await Pest.create(req.body);

        res.status(201).json({
            success: true,
            data: pest
        });
    } catch (error) {
        next(error);
    }
};

exports.getPestsByCrop = async (req, res, next) => {
    try {
        const pests = await Pest.find({ affectedCrops: req.params.cropId });

        res.json({
            success: true,
            count: pests.length,
            data: pests
        });
    } catch (error) {
        next(error);
    }
};