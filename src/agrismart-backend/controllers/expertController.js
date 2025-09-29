const Expert = require('../models/Expert');
const User = require('../models/User');
const { validationResult } = require('express-validator');

exports.getAllExperts = async (req, res, next) => {
    try {
        const { specialization } = req.query;
        let query = { verified: true };

        if (specialization) {
            query.specialization = { $in: [specialization] };
        }

        const experts = await Expert.find(query)
            .populate('user', 'name email avatar')
            .sort({ 'rating.average': -1 });

        res.json({
            success: true,
            count: experts.length,
            data: experts
        });
    } catch (error) {
        next(error);
    }
};

exports.getExpert = async (req, res, next) => {
    try {
        const expert = await Expert.findById(req.params.id)
            .populate('user', 'name email avatar phone location');

        if (!expert) {
            return res.status(404).json({
                success: false,
                message: 'Expert not found'
            });
        }

        res.json({
            success: true,
            data: expert
        });
    } catch (error) {
        next(error);
    }
};

exports.becomeExpert = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        // Check if user is already an expert
        const existingExpert = await Expert.findOne({ user: req.user.id });
        if (existingExpert) {
            return res.status(400).json({
                success: false,
                message: 'You are already registered as an expert'
            });
        }

        const expertData = {
            user: req.user.id,
            ...req.body
        };

        const expert = await Expert.create(expertData);
        await expert.populate('user', 'name email avatar');

        // Update user role to expert
        await User.findByIdAndUpdate(req.user.id, { role: 'expert' });

        res.status(201).json({
            success: true,
            data: expert
        });
    } catch (error) {
        next(error);
    }
};

exports.updateExpertProfile = async (req, res, next) => {
    try {
        const expert = await Expert.findOne({ user: req.user.id });

        if (!expert) {
            return res.status(404).json({
                success: false,
                message: 'Expert profile not found'
            });
        }

        const updatedExpert = await Expert.findByIdAndUpdate(
            expert._id,
            req.body,
            { new: true, runValidators: true }
        ).populate('user', 'name email avatar');

        res.json({
            success: true,
            data: updatedExpert
        });
    } catch (error) {
        next(error);
    }
};

exports.scheduleConsultation = async (req, res, next) => {
    try {
        const { expertId, date, time, duration, topic } = req.body;

        const expert = await Expert.findById(expertId);

        if (!expert) {
            return res.status(404).json({
                success: false,
                message: 'Expert not found'
            });
        }

        // In a real application, this would create a calendar event
        // and send notifications to both parties

        const consultation = {
            user: req.user.id,
            expert: expertId,
            date,
            time,
            duration,
            topic,
            status: 'scheduled',
            createdAt: new Date()
        };

        // This would be saved to a Consultation model in a real application
        // For now, we'll just return a success message

        res.json({
            success: true,
            message: 'Consultation scheduled successfully',
            data: consultation
        });
    } catch (error) {
        next(error);
    }
};

exports.getLearningResources = async (req, res, next) => {
    try {
        const { cropId } = req.query;

        // In a real application, this would fetch from a database
        // For now, we'll return sample data

        const resources = [
            {
                id: 1,
                title: 'Tomato Cultivation Guide',
                type: 'video',
                duration: '15:30',
                crop: 'Tomatoes',
                successRate: 85,
                difficulty: 'medium',
                url: '/resources/tomato-guide'
            },
            {
                id: 2,
                title: 'Organic Pest Control Methods',
                type: 'article',
                crop: 'General',
                successRate: 92,
                difficulty: 'easy',
                url: '/resources/organic-pest-control'
            },
            {
                id: 3,
                title: 'Wheat Farming Techniques',
                type: 'video',
                duration: '22:15',
                crop: 'Wheat',
                successRate: 78,
                difficulty: 'hard',
                url: '/resources/wheat-farming'
            }
        ];

        // Filter by crop if specified
        const filteredResources = cropId
            ? resources.filter(resource => resource.crop.toLowerCase().includes(cropId.toLowerCase()))
            : resources;

        res.json({
            success: true,
            count: filteredResources.length,
            data: filteredResources
        });
    } catch (error) {
        next(error);
    }
};