const User = require('../models/User');
const Message = require('../models/Message');
const Follow = require('../models/Follow');

const userController = {
  async getProfile(req, res) {
    try {
      const user = await User.findById(req.params.id);
      if (!user) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async deleteUser(req, res) {
    try {
      const userId = req.params.id;
      
      // Eliminar todos los mensajes y relaciones de seguimiento del usuario
      await Message.deleteByUserId(userId);
      await Follow.deleteAllByUser(userId);
      
      const user = await User.delete(userId);
      if (!user) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
      }
      
      res.json({ message: 'Usuario eliminado exitosamente' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = userController;