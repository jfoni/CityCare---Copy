const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaint.controller');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');

router.post('/', verifyToken, upload.single('image'), complaintController.createComplaint);
router.get('/', complaintController.getAllComplaints);
router.get('/my', verifyToken, complaintController.getMyComplaints);
router.get('/my-issues', verifyToken, complaintController.getMyComplaints); // Match frontend call
router.get('/search', complaintController.searchComplaints);
router.patch('/upvote/:id', verifyToken, complaintController.upvoteComplaint);
router.post('/:id/status', verifyToken, isAdmin, complaintController.updateStatus);
router.post('/:id/assign', verifyToken, isAdmin, complaintController.assignComplaint);
router.delete('/:id', verifyToken, complaintController.deleteComplaint);
router.get('/:id', verifyToken, complaintController.getComplaintById);

module.exports = router;
