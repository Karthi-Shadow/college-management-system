
const faculty = require('../models/Faculty');

exports.createFaculty = async (req, res) => {
    const data = await faculty.create(req.body);
    res.json(data);
};

exports.getFaculty = async (req, res) => {
    const data = await faculty.find();
    res.json(data);
};

exports.updateFaculty = async (req, res) => {
    const data = await faculty.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(data);
};

exports.deleteFaculty = async (req, res) => {
    const data = await faculty.findByIdAndDelete(
        req.params.id
    );
    res.json(data);
};
