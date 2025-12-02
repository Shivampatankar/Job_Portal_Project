const pool = require('../config/db');

async function createJob(req, res, next) {
  try {
    if (req.user.role !== 'client') return res.status(403).json({ error: 'Only clients can post jobs' });
    const { title, description, category, budget_min, budget_max, location } = req.body;
    if (!title || !description) return res.status(400).json({ error: 'Title and description required' });

    const [result] = await pool.execute(
      'INSERT INTO jobs (client_id, title, description, category, budget_min, budget_max, location) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [req.user.id, title, description, category || null, budget_min || null, budget_max || null, location || null]
    );

    const [rows] = await pool.execute('SELECT * FROM jobs WHERE id = ?', [result.insertId]);
    res.status(201).json({ job: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function listJobs(req, res, next) {
  try {
    const [rows] = await pool.execute('SELECT j.*, u.name as client_name FROM jobs j JOIN users u ON j.client_id = u.id ORDER BY j.created_at DESC');
    res.json({ jobs: rows });
  } catch (err) {
    next(err);
  }
}

async function getJob(req, res, next) {
  try {
    const jobId = req.params.id;
    const [rows] = await pool.execute('SELECT j.*, u.name as client_name FROM jobs j JOIN users u ON j.client_id = u.id WHERE j.id = ?', [jobId]);
    if (!rows.length) return res.status(404).json({ error: 'Job not found' });
    res.json({ job: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function updateJob(req, res, next) {
  try {
    const jobId = req.params.id;
    const [rows] = await pool.execute('SELECT * FROM jobs WHERE id = ?', [jobId]);
    if (!rows.length) return res.status(404).json({ error: 'Job not found' });
    const job = rows[0];
    if (job.client_id !== req.user.id) return res.status(403).json({ error: 'Not allowed' });

    const { title, description, category, budget_min, budget_max, location, status } = req.body;
    await pool.execute(
      'UPDATE jobs SET title = ?, description = ?, category = ?, budget_min = ?, budget_max = ?, location = ?, status = ? WHERE id = ?',
      [title || job.title, description || job.description, category || job.category, budget_min || job.budget_min, budget_max || job.budget_max, location || job.location, status || job.status, jobId]
    );

    const [updated] = await pool.execute('SELECT * FROM jobs WHERE id = ?', [jobId]);
    res.json({ job: updated[0] });
  } catch (err) {
    next(err);
  }
}

async function deleteJob(req, res, next) {
  try {
    const jobId = req.params.id;
    const [rows] = await pool.execute('SELECT * FROM jobs WHERE id = ?', [jobId]);
    if (!rows.length) return res.status(404).json({ error: 'Job not found' });
    const job = rows[0];
    if (job.client_id !== req.user.id) return res.status(403).json({ error: 'Not allowed' });

    await pool.execute('DELETE FROM jobs WHERE id = ?', [jobId]);
    res.json({ message: 'Job deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = { createJob, listJobs, getJob, updateJob, deleteJob };
