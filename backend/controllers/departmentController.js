const department = require('../models/Department');

exports.createDepartment = async (req, res) => {
    const data = await department.create(req.body);
    res.json(data);
};

exports.getDepartment = async (req, res) => {
    const data = await department.find();
    res.json(data);
};

exports.updateDepartment = async (req, res) => {
    const data = await department.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(data);
};

exports.deleteDepartment = async (req, res) => {
    const data = await department.findByIdAndDelete(
        req.params.id
    );
    res.json(data);
};