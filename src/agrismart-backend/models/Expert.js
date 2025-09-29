const mongoose = require('mongoose');

const expertSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    specialization: [String],
    qualifications: [String],
    experience: Number, // in years
    languages: [String],
    consultationFee: Number,
    availability: {
        days: [String],
        timeSlots: [String]
    },
    rating: {
        average: {
            type: Number,
            default: 0
        },
        count: {
            type: Number,
            default: 0
        }
    },
    bio: String,
    verified: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Expert', expertSchema);