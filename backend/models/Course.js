const mongoose = require('mongoose');
const courseSchema = new mongoose.Schema({
    CourseName: String,
    duration: Number
})
module.exports = mongoose.model('Course', courseSchema);