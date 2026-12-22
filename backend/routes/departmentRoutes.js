const express = require('express');
const router = express.Router();

const{
    createDepartment,
    getDepartment,
    updateDepartment,
    deleteDepartment
}
= require('../controllers/departmentController');

router.post('/', createDepartment);
router.get('/', getDepartment);
router.put('/:id', updateDepartment);
router.delete('/:id', deleteDepartment);    

module.exports = router;