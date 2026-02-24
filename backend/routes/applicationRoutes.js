const express = require('express');
const {
    applyToJob,
    getMyApplications,
    getApplications,
    updateApplicationStatus,
} = require('../controllers/applicationController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.post('/:jobId', protect, authorize('student'), applyToJob);
router.get('/my', protect, authorize('student'), getMyApplications);

router.get('/', protect, authorize('admin'), getApplications);
router.put('/:id', protect, authorize('admin'), updateApplicationStatus);

module.exports = router;
