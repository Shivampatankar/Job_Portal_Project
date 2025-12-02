const express = require('express');
const router = express.Router();
const { authenticate } = require('../middlewares/auth.middleware');
const apps = require('../controllers/applications.controller');

router.post('/:jobId/apply', authenticate, apps.applyToJob);
router.get('/my', authenticate, apps.getMyApplications);
router.get('/:jobId', authenticate, apps.listApplicationsForJob);
router.put('/status/:id', authenticate, apps.updateApplicationStatus);

module.exports = router;
