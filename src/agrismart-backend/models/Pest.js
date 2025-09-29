const mongoose = require('mongoose');

const pestSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    scientificName: String,
    description: String,
    affectedCrops: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Crop'
    }],
    symptoms: [String],
    preventionMethods: [String],
    organicTreatments: [String],
    chemicalTreatments: [String],
    images: [String],
    severity: {
        type: String,
        enum: ['low', 'medium', 'high', 'critical']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Pest', pestSchema);