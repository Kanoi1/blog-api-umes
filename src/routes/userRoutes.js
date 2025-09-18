const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authenticateToken = require('../middleware/auth');

router.get('/:id', userController.getProfile);
router.delete('/:id', authenticateToken, userController.deleteUser);

module.exports = router;