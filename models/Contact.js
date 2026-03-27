const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    service: { type: String, enum: ['pool-lining', 'renovation', 'maintenance', 'resurfacing', 'other'], default: 'other' },
    message: { type: String, required: true, trim: true },
    status: { type: String, enum: ['new', 'contacted', 'completed', 'archived'], default: 'new' },
    notified: { email: { type: Boolean, default: false }, whatsapp: { type: Boolean, default: false } },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Contact', contactSchema);