const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const authCtrl = require('../controllers/auth.controller');

const signupValidation = [
  body('name').isLength({ min: 2 }),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('role').optional().isIn(['client','freelancer'])
];

router.post('/signup', signupValidation, (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  authCtrl.signup(req, res, next);
});

router.post('/login', [
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('role').optional().isIn(['client','freelancer'])
], (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  authCtrl.login(req, res, next);
});

// confirm or set role after login (if role was left null)
router.post('/confirm-role', authCtrl.confirmRole);

module.exports = router;
