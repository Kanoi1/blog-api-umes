const pool = require('../../config/database');

const Message = {
  async create(userId, content) {
    const result = await pool.query(
      'INSERT INTO messages (user_id, content) VALUES ($1, $2) RETURNING *',
      [userId, content]
    );
    return result.rows[0];
  },

  async findByUserId(userId) {
    const result = await pool.query(
      'SELECT * FROM messages WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return result.rows;
  },

  async findLatest(limit = 10) {
    const result = await pool.query(
      `SELECT m.*, u.email as user_email 
       FROM messages m 
       JOIN users u ON m.user_id = u.id 
       ORDER BY m.created_at DESC 
       LIMIT $1`,
      [limit]
    );
    return result.rows;
  },

  async findByText(text) {
    const result = await pool.query(
      `SELECT m.*, u.email as user_email 
       FROM messages m 
       JOIN users u ON m.user_id = u.id 
       WHERE m.content ILIKE $1 
       ORDER BY m.created_at DESC`,
      [`%${text}%`]
    );
    return result.rows;
  },

  async findByFollowedUsers(followerId) {
    const result = await pool.query(
      `SELECT m.*, u.email as user_email 
       FROM messages m 
       JOIN users u ON m.user_id = u.id
       JOIN followers f ON f.followed_id = m.user_id
       WHERE f.follower_id = $1
       ORDER BY m.created_at DESC`,
      [followerId]
    );
    return result.rows;
  },

  async deleteByUserId(userId) {
    await pool.query('DELETE FROM messages WHERE user_id = $1', [userId]);
  }
};

module.exports = Message;