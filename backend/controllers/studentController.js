
const Student = require('../models/Student');

// Create student
exports.createStudent = async (req, res) => {
    const data = await Student.create(req.body);
    res.json(data);
};

// Get all students
exports.getStudents = async (req, res) => {
    const data = await Student.find();
    res.json(data);
};

// Update student
exports.updateStudent = async (req, res) => {
    const data = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(data);
};

// Delete student
exports.deleteStudent = async (req, res) => {
    const data = await Student.findByIdAndDelete(
        req.params.id
    );
    res.json(data);
};
