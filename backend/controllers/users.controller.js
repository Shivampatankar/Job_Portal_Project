const pool = require('../config/db');

async function getProfile(req, res, next) {
  try {
    const userId = req.params.id || req.user.id;
    const [rows] = await pool.execute('SELECT id, name, email, role, bio, skills, created_at FROM users WHERE id = ?', [userId]);
    if (!rows.length) return res.status(404).json({ error: 'User not found' });
    res.json({ user: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function updateProfile(req, res, next) {
  try {
    const userId = req.user.id;
    const { name, bio, skills } = req.body;
    await pool.execute('UPDATE users SET name = ?, bio = ?, skills = ? WHERE id = ?', [name || req.user.name, bio || null, skills || null, userId]);
    const [rows] = await pool.execute('SELECT id, name, email, role, bio, skills FROM users WHERE id = ?', [userId]);
    res.json({ user: rows[0] });
  } catch (err) {
    next(err);
  }
}

module.exports = { getProfile, updateProfile };
