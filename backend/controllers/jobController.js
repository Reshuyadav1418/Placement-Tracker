const Job = require('../models/Job');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get all jobs
// @route   GET /api/v1/jobs
// @access  Public
exports.getJobs = asyncHandler(async (req, res, next) => {
    const jobs = await Job.find().sort('-createdAt');

    res.status(200).json({
        success: true,
        count: jobs.length,
        data: jobs,
    });
});

// @desc    Get single job
// @route   GET /api/v1/jobs/:id
// @access  Public
exports.getJob = asyncHandler(async (req, res, next) => {
    const job = await Job.findById(req.params.id);

    if (!job) {
        return res.status(404).json({
            success: false,
            message: `Job not found with id of ${req.params.id}`,
        });
    }

    res.status(200).json({
        success: true,
        data: job,
    });
});

// @desc    Create new job
// @route   POST /api/v1/jobs
// @access  Private/Admin
exports.createJob = asyncHandler(async (req, res, next) => {
    // Add user to req.body
    req.body.postedBy = req.user.id;

    const job = await Job.create(req.body);

    res.status(201).json({
        success: true,
        data: job,
    });
});

// @desc    Update job
// @route   PUT /api/v1/jobs/:id
// @access  Private/Admin
exports.updateJob = asyncHandler(async (req, res, next) => {
    let job = await Job.findById(req.params.id);

    if (!job) {
        return res.status(404).json({
            success: false,
            message: `Job not found with id of ${req.params.id}`,
        });
    }

    job = await Job.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
    });

    res.status(200).json({
        success: true,
        data: job,
    });
});

// @desc    Delete job
// @route   DELETE /api/v1/jobs/:id
// @access  Private/Admin
exports.deleteJob = asyncHandler(async (req, res, next) => {
    const job = await Job.findById(req.params.id);

    if (!job) {
        return res.status(404).json({
            success: false,
            message: `Job not found with id of ${req.params.id}`,
        });
    }

    await job.deleteOne();

    res.status(200).json({
        success: true,
        data: {},
    });
});
