const pool = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10');

async function signup(req, res, next) {
  try {
    const { name, email, password, role, bio, skills } = req.body;
    const [existing] = await pool.execute('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length) return res.status(400).json({ error: 'Email already registered' });

    const hash = await bcrypt.hash(password, saltRounds);
    const [result] = await pool.execute(
      'INSERT INTO users (name, email, password_hash, role, bio, skills) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, hash, role || null, bio || null, skills || null]
    );

    const userId = result.insertId;
    const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

    res.status(201).json({ message: 'User created', token, user: { id: userId, name, email, role } });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password, role } = req.body;
    const [rows] = await pool.execute('SELECT id, name, email, role, password_hash FROM users WHERE email = ?', [email]);
    if (!rows.length) return res.status(400).json({ error: 'Invalid credentials' });

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(400).json({ error: 'Invalid credentials' });

    
    if (role && user.role !== role) {
      return res.status(400).json({ error: `This account is registered as ${user.role}, not ${role}` });
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
}

async function confirmRole(req, res, next) {
  try {
    const { token, role } = req.body;
    if (!token || !role) return res.status(400).json({ error: 'token and role required' });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!['client','freelancer'].includes(role)) return res.status(400).json({ error: 'Invalid role' });
    await pool.execute('UPDATE users SET role = ? WHERE id = ?', [role, decoded.id]);
    res.json({ message: 'Role set' });
  } catch (err) {
    next(err);
  }
}

module.exports = { signup, login, confirmRole };
