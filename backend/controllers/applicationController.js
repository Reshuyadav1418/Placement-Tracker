const Application = require('../models/Application');
const Job = require('../models/Job');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Apply to a job
// @route   POST /api/v1/applications/:jobId
// @access  Private/Student
exports.applyToJob = asyncHandler(async (req, res, next) => {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
        return res.status(404).json({
            success: false,
            message: `No job found with id ${req.params.jobId}`,
        });
    }

    // Check if already applied
    const alreadyApplied = await Application.findOne({
        job: req.params.jobId,
        student: req.user.id,
    });

    if (alreadyApplied) {
        return res.status(400).json({
            success: false,
            message: 'You have already applied to this job',
        });
    }

    const application = await Application.create({
        job: req.params.jobId,
        student: req.user.id,
    });

    res.status(201).json({
        success: true,
        data: application,
    });
});

// @desc    Get student's applications
// @route   GET /api/v1/applications/my
// @access  Private/Student
exports.getMyApplications = asyncHandler(async (req, res, next) => {
    const applications = await Application.find({ student: req.user.id }).populate({
        path: 'job',
        select: 'title companyName location salary',
    });

    res.status(200).json({
        success: true,
        count: applications.length,
        data: applications,
    });
});

// @desc    Get all applications (Admin only)
// @route   GET /api/v1/applications
// @access  Private/Admin
exports.getApplications = asyncHandler(async (req, res, next) => {
    const applications = await Application.find()
        .populate({
            path: 'job',
            select: 'title companyName',
        })
        .populate({
            path: 'student',
            select: 'name email branch',
        });

    res.status(200).json({
        success: true,
        count: applications.length,
        data: applications,
    });
});

// @desc    Update application status
// @route   PUT /api/v1/applications/:id
// @access  Private/Admin
exports.updateApplicationStatus = asyncHandler(async (req, res, next) => {
    const application = await Application.findByIdAndUpdate(
        req.params.id,
        { status: req.body.status },
        {
            new: true,
            runValidators: true,
        }
    );

    if (!application) {
        return res.status(404).json({
            success: false,
            message: `No application found with id ${req.params.id}`,
        });
    }

    res.status(200).json({
        success: true,
        data: application,
    });
});
