
const course = require('../models/Course');

// Create Course
exports.createCourse = async (req, res) => {
    const data = await course.create(req.body);
    res.json(data);
};

// Get all Courses
exports.getCourses = async (req, res) => {
    const data = await course.find();
    res.json(data);
};

// Update Course
exports.updateCourse = async (req, res) => {
    const data = await course.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(data);
};

// Delete Course
exports.deleteCourse = async (req, res) => {
    const data = await course.findByIdAndDelete(
        req.params.id
    );
    res.json(data);
};
