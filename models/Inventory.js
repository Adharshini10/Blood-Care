const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true },
    bloodGroup: { type: String, required: true, enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] },
    quantity: { type: Number, required: true, default: 0 }, // In units or ml
    lastUpdated: { type: Date, default: Date.now }
});

// Compound index to ensure unique inventory item per hospital per blood group
inventorySchema.index({ hospital: 1, bloodGroup: 1 }, { unique: true });

module.exports = mongoose.model('Inventory', inventorySchema);
