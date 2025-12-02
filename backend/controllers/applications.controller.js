const pool = require('../config/db');

async function applyToJob(req, res, next) {
  try {
    if (req.user.role !== 'freelancer') return res.status(403).json({ error: 'Only freelancers can apply' });

    const jobId = req.params.jobId;
    const { cover_letter, proposed_budget } = req.body;

    const [jobs] = await pool.execute('SELECT * FROM jobs WHERE id = ?', [jobId]);
    if (!jobs.length) return res.status(404).json({ error: 'Job not found' });
    if (jobs[0].status !== 'open') return res.status(400).json({ error: 'Job is not open' });

    const [result] = await pool.execute(
      'INSERT INTO applications (job_id, freelancer_id, cover_letter, proposed_budget) VALUES (?, ?, ?, ?)',
      [jobId, req.user.id, cover_letter || null, proposed_budget || null]
    );

    const [rows] = await pool.execute('SELECT * FROM applications WHERE id = ?', [result.insertId]);
    res.status(201).json({ application: rows[0] });
  } catch (err) {
    if (err && err.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'Already applied' });
    next(err);
  }
}

async function listApplicationsForJob(req, res, next) {
  try {
    const jobId = req.params.jobId;
    const [rows] = await pool.execute(
      'SELECT a.*, u.name as freelancer_name, u.skills FROM applications a JOIN users u ON a.freelancer_id = u.id WHERE a.job_id = ? ORDER BY a.created_at DESC',
      [jobId]
    );
    res.json({ applications: rows });
  } catch (err) {
    next(err);
  }
}

async function getMyApplications(req, res, next) {
  try {
    const [rows] = await pool.execute(
      'SELECT a.*, j.title as job_title, j.budget_min, j.budget_max FROM applications a JOIN jobs j ON a.job_id = j.id WHERE a.freelancer_id = ? ORDER BY a.created_at DESC',
      [req.user.id]
    );
    res.json({ applications: rows });
  } catch (err) {
    next(err);
  }
}

async function updateApplicationStatus(req, res, next) {
  try {
    const applicationId = req.params.id;
    const { status } = req.body;
    const [apps] = await pool.execute('SELECT * FROM applications WHERE id = ?', [applicationId]);
    if (!apps.length) return res.status(404).json({ error: 'Application not found' });
    const appRow = apps[0];

    const [jobs] = await pool.execute('SELECT * FROM jobs WHERE id = ?', [appRow.job_id]);
    if (!jobs.length) return res.status(404).json({ error: 'Job not found' });
    const job = jobs[0];
    if (job.client_id !== req.user.id) return res.status(403).json({ error: 'Not allowed' });

    await pool.execute('UPDATE applications SET status = ? WHERE id = ?', [status, applicationId]);
    const [updated] = await pool.execute('SELECT * FROM applications WHERE id = ?', [applicationId]);
    res.json({ application: updated[0] });
  } catch (err) {
    next(err);
  }
}

module.exports = { applyToJob, listApplicationsForJob, getMyApplications, updateApplicationStatus };
