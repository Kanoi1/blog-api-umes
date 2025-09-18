const Follow = require('../models/Follow');

const followController = {
  async followUser(req, res) {
    try {
      const followerId = req.userId;
      const followedId = req.params.id;
      
      if (followerId === parseInt(followedId)) {
        return res.status(400).json({ error: 'No puedes seguirte a ti mismo' });
      }

      const follow = await Follow.create(followerId, followedId);
      res.status(201).json({ message: 'Usuario seguido exitosamente' });
    } catch (error) {
      if (error.code === '23505') {
        return res.status(400).json({ error: 'Ya sigues a este usuario' });
      }
      res.status(500).json({ error: error.message });
    }
  },

  async unfollowUser(req, res) {
    try {
      const followerId = req.userId;
      const followedId = req.params.id;
      
      const result = await Follow.delete(followerId, followedId);
      if (!result) {
        return res.status(404).json({ error: 'No estás siguiendo a este usuario' });
      }
      
      res.json({ message: 'Dejaste de seguir al usuario exitosamente' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async getFollowedUsers(req, res) {
    try {
      const followerId = req.userId;
      const followedUsers = await Follow.findFollowedUsers(followerId);
      res.json(followedUsers);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = followController;