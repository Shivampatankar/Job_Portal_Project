const express = require('express');
const router = express.Router();
const { authenticate } = require('../middlewares/auth.middleware');
const ratingsCtrl = require('../controllers/ratings.controller');

// rate a user (client or freelancer) after job completion
router.post('/', authenticate, ratingsCtrl.createRating);
router.get('/user/:userId', ratingsCtrl.getRatingsForUser);
router.get('/user/:userId/average', ratingsCtrl.getAverageRating);

module.exports = router;
