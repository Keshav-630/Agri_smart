const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    farmer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    buyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    crop: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Crop',
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    unit: {
        type: String,
        enum: ['kg', 'ton', 'quintal', 'bag'],
        default: 'kg'
    },
    pricePerUnit: {
        type: Number,
        required: true
    },
    totalAmount: Number,
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
        default: 'pending'
    },
    deliveryAddress: {
        address: String,
        city: String,
        state: String,
        country: String
    },
    expectedDelivery: Date,
    isGrowToDemand: {
        type: Boolean,
        default: false
    },
    growToDemandDetails: {
        advancePayment: Number,
        plantingDate: Date,
        expectedHarvestDate: Date,
        qualityStandards: [String]
    }
}, {
    timestamps: true
});

// Calculate total amount before saving
orderSchema.pre('save', function (next) {
    this.totalAmount = this.quantity * this.pricePerUnit;
    next();
});

module.exports = mongoose.model('Order', orderSchema);