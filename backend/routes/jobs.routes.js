const express = require('express');
const router = express.Router();
const { authenticate } = require('../middlewares/auth.middleware');
const jobsCtrl = require('../controllers/jobs.controller');

router.get('/', jobsCtrl.listJobs);
router.get('/:id', jobsCtrl.getJob);
router.post('/', authenticate, jobsCtrl.createJob);
router.put('/:id', authenticate, jobsCtrl.updateJob);
router.delete('/:id', authenticate, jobsCtrl.deleteJob);

module.exports = router;
