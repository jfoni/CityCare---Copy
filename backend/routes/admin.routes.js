const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');

router.get('/stats', verifyToken, isAdmin, adminController.getStats);
router.get('/complaints', verifyToken, isAdmin, adminController.getAllComplaintsAdmin);
router.post('/assign', verifyToken, isAdmin, adminController.assignComplaint);
router.post('/update-status', verifyToken, isAdmin, adminController.updateStatus);
router.get('/category-stats', verifyToken, isAdmin, adminController.getCategoryStats);

// User Management
router.get('/users', verifyToken, isAdmin, adminController.getAllUsers);
router.patch('/users/:email/role', verifyToken, isAdmin, adminController.updateUserRole);
router.patch('/users/:email/make-admin', verifyToken, isAdmin, (req, res) => {
    req.body.role = 'Admin';
    adminController.updateUserRole(req, res);
});

// Staff Management
router.get('/staff', verifyToken, isAdmin, adminController.getAllStaff);
router.delete('/staff/:id', verifyToken, isAdmin, adminController.deleteStaff);

module.exports = router;
