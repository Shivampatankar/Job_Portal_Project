const pool = require('../config/db');

async function createRating(req, res, next) {
  try {
    const raterId = req.user.id;
    const { rated_user_id, job_id, rating, review } = req.body;
    if (!rated_user_id || !rating) return res.status(400).json({ error: 'rated_user_id and rating required' });
    if (rating < 1 || rating > 5) return res.status(400).json({ error: 'rating must be 1-5' });

    console.log('Creating rating:', { raterId, rated_user_id, job_id, rating, review });

    const [result] = await pool.execute(
      'INSERT INTO ratings (rater_id, rated_user_id, job_id, rating, review) VALUES (?, ?, ?, ?, ?)',
      [raterId, rated_user_id, job_id || null, parseInt(rating), review || null]
    );

    const [rows] = await pool.execute('SELECT * FROM ratings WHERE id = ?', [result.insertId]);
    console.log('Rating created:', rows[0]);
    res.status(201).json({ rating: rows[0] });
  } catch (err) {
    console.error('Rating creation error:', err);
    next(err);
  }
}

async function getRatingsForUser(req, res, next) {
  try {
    const userId = req.params.userId;
    const [rows] = await pool.execute('SELECT r.*, u.name as rater_name FROM ratings r JOIN users u ON r.rater_id = u.id WHERE r.rated_user_id = ? ORDER BY r.created_at DESC', [userId]);
    res.json({ ratings: rows });
  } catch (err) {
    next(err);
  }
}

async function getAverageRating(req, res, next) {
  try {
    const userId = req.params.userId;
    const [rows] = await pool.execute('SELECT AVG(rating) as avgRating, COUNT(*) as total FROM ratings WHERE rated_user_id = ?', [userId]);
    res.json({ average: rows[0] });
  } catch (err) {
    next(err);
  }
}

module.exports = { createRating, getRatingsForUser, getAverageRating };
