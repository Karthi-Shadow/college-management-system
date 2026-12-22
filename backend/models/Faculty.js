
const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
    name: String,
    subject: String,
    experience: Number
});

module.exports = mongoose.model('Faculty', facultySchema);
