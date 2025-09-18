const pool = require('../../config/database');

const Follow = {
  async create(followerId, followedId) {
    const result = await pool.query(
      'INSERT INTO followers (follower_id, followed_id) VALUES ($1, $2) RETURNING *',
      [followerId, followedId]
    );
    return result.rows[0];
  },

  async delete(followerId, followedId) {
    const result = await pool.query(
      'DELETE FROM followers WHERE follower_id = $1 AND followed_id = $2 RETURNING *',
      [followerId, followedId]
    );
    return result.rows[0];
  },

  async findFollowedUsers(followerId) {
    const result = await pool.query(
      `SELECT u.id, u.email 
       FROM users u 
       JOIN followers f ON u.id = f.followed_id 
       WHERE f.follower_id = $1`,
      [followerId]
    );
    return result.rows;
  },

  async deleteAllByUser(userId) {
    await pool.query(
      'DELETE FROM followers WHERE follower_id = $1 OR followed_id = $1',
      [userId]
    );
  }
};

module.exports = Follow;