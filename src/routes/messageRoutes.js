const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
const authenticateToken = require('../middleware/auth');

router.post('/', authenticateToken, messageController.createMessage);
router.get('/latest', messageController.getLatestMessages);
router.get('/user/:userId', messageController.getUserMessages);
router.get('/feed', authenticateToken, messageController.getFollowedMessages);
router.get('/search', messageController.searchMessages);

module.exports = router;