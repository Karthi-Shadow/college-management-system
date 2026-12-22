
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true
    },

    profileImage: {
        type: String,
        default: null
    },

    role: {
        type: String,
        enum: ['admin', 'faculty'],
        default: 'admin'
    }

});

module.exports = mongoose.model('User', userSchema);
