const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please add a job title'],
            trim: true,
        },
        companyName: {
            type: String,
            required: [true, 'Please add a company name'],
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Please add a description'],
        },
        location: {
            type: String,
            required: [true, 'Please add a location'],
        },
        salary: {
            type: String,
            required: [true, 'Please add salary details'],
        },
        requirements: {
            type: [String],
            required: [true, 'Please add requirements'],
        },
        deadline: {
            type: Date,
            required: [true, 'Please add a deadline date'],
        },
        postedBy: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Job', jobSchema);
