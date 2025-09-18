const Message = require('../models/Message');

const messageController = {
  async createMessage(req, res) {
    try {
      const { content } = req.body;
      const userId = req.userId;
      
      if (!content) {
        return res.status(400).json({ error: 'El contenido del mensaje es requerido' });
      }

      const message = await Message.create(userId, content);
      res.status(201).json(message);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async getLatestMessages(req, res) {
    try {
      const messages = await Message.findLatest();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async getUserMessages(req, res) {
    try {
      const messages = await Message.findByUserId(req.params.userId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async getFollowedMessages(req, res) {
    try {
      const userId = req.userId;
      const messages = await Message.findByFollowedUsers(userId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async searchMessages(req, res) {
    try {
      const { q } = req.query;
      
      if (!q) {
        return res.status(400).json({ error: 'Parámetro de búsqueda requerido' });
      }

      const messages = await Message.findByText(q);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = messageController;