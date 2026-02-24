const express = require('express');
const {
    getJobs,
    getJob,
    createJob,
    updateJob,
    deleteJob,
} = require('../controllers/jobController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router
    .route('/')
    .get(getJobs)
    .post(protect, authorize('admin'), createJob);

router
    .route('/:id')
    .get(getJob)
    .put(protect, authorize('admin'), updateJob)
    .delete(protect, authorize('admin'), deleteJob);

module.exports = router;
