const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { verifyToken } = require('../middleware/auth.middleware');

router.get('/:email/role', verifyToken, authController.getUserRole);

module.exports = router;
