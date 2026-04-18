const express = require('express');
const router = express.Router();
const departmentController = require('../controllers/department.controller');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');

router.post('/', verifyToken, isAdmin, departmentController.createDepartment);
router.get('/', verifyToken, departmentController.getAllDepartments);

module.exports = router;
