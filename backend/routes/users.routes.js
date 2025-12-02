const express = require('express');
const router = express.Router();
const { authenticate } = require('../middlewares/auth.middleware');
const usersCtrl = require('../controllers/users.controller');

router.get('/me', authenticate, usersCtrl.getProfile);
router.get('/:id', authenticate, usersCtrl.getProfile);
router.put('/me', authenticate, usersCtrl.updateProfile);

module.exports = router;
