const express = require('express');
const router = express.Router();
const followController = require('../controllers/followController');
const authenticateToken = require('../middleware/auth');

router.post('/:id', authenticateToken, followController.followUser);
router.delete('/:id', authenticateToken, followController.unfollowUser);
router.get('/', authenticateToken, followController.getFollowedUsers);

module.exports = router;