const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    scientificName: String,
    description: String,
    idealConditions: {
        temperature: {
            min: Number,
            max: Number
        },
        rainfall: {
            min: Number,
            max: Number
        },
        soilpH: {
            min: Number,
            max: Number
        },
        soilType: [String]
    },
    regions: [{
        type: String,
        enum: ['mountain', 'coastal', 'plains', 'arid']
    }],
    growingSeason: String,
    timeToHarvest: Number, // in days
    yieldPerAcre: Number,
    image: String,
    successRate: Number, // percentage
    difficulty: {
        type: String,
        enum: ['easy', 'medium', 'hard']
    },
    waterRequirements: String,
    commonPests: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Pest'
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('Crop', cropSchema);