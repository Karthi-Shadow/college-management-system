const mongoose = require('mongoose');
const departmentSchema = new mongoose.Schema({
    departmentName: String,
    headoftheDepartment: String,
})
module.exports = mongoose.model('Department', departmentSchema);