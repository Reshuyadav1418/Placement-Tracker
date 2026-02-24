import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Plus, Users, Briefcase, CheckCircle2, XCircle, Clock, Trash2, Edit2, ArrowRight, ExternalLink } from 'lucide-react';

const AdminDashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('jobs'); // 'jobs' or 'applications'
    const [showJobModal, setShowJobModal] = useState(false);
    const [newJob, setNewJob] = useState({
        title: '',
        companyName: '',
        description: '',
        location: '',
        salary: '',
        requirements: '',
        deadline: '',
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [jobsRes, appsRes] = await Promise.all([
                api.get('/jobs'),
                api.get('/applications')
            ]);
            setJobs(jobsRes.data.data);
            setApplications(appsRes.data.data);
        } catch (err) {
            console.error('Failed to fetch data');
        } finally {
            setLoading(false);
        }
    };

    const handeCreateJob = async (e) => {
        e.preventDefault();
        try {
            const jobData = {
                ...newJob,
                requirements: newJob.requirements.split(',').map(r => r.trim()),
            };
            await api.post('/jobs', jobData);
            setShowJobModal(false);
            setNewJob({ title: '', companyName: '', description: '', location: '', salary: '', requirements: '', deadline: '' });
            fetchData();
        } catch (err) {
            alert('Failed to create job');
        }
    };

    const handleUpdateStatus = async (appId, status) => {
        try {
            await api.put(`/applications/${appId}`, { status });
            fetchData();
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const handleDeleteJob = async (jobId) => {
        if (window.confirm('Are you sure you want to delete this job?')) {
            try {
                await api.delete(`/jobs/${jobId}`);
                fetchData();
            } catch (err) {
                alert('Failed to delete job');
            }
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter">Admin Control Center</h1>
                    <p className="text-neutral-500">Manage placement drives and student applications.</p>
                </div>

                <div className="flex bg-neutral-900 p-1 rounded-2xl border border-neutral-800">
                    <button
                        onClick={() => setActiveTab('jobs')}
                        className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'jobs' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-neutral-500 hover:text-neutral-300'
                            }`}
                    >
                        Manage Jobs
                    </button>
                    <button
                        onClick={() => setActiveTab('applications')}
                        className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'applications' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-neutral-500 hover:text-neutral-300'
                            }`}
                    >
                        Applications
                    </button>
                </div>
            </div>

            {activeTab === 'jobs' ? (
                <div className="space-y-6">
                    <div className="flex justify-between items-center bg-indigo-600/5 border border-indigo-500/10 p-6 rounded-3xl">
                        <div>
                            <h3 className="text-xl font-bold text-white uppercase tracking-tight">Active Job Postings</h3>
                            <p className="text-neutral-500 text-sm">You have {jobs.length} roles listed.</p>
                        </div>
                        <button
                            onClick={() => setShowJobModal(true)}
                            className="bg-indigo-600 hover:bg-indigo-500 text-white p-4 rounded-2xl shadow-xl shadow-indigo-500/20 transition-all flex items-center gap-2 font-bold uppercase tracking-widest text-xs"
                        >
                            <Plus size={20} /> Post New Job
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {jobs.map((job) => (
                            <div key={job._id} className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 group">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="bg-neutral-800 p-2.5 rounded-xl text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                        <Briefcase size={20} />
                                    </div>
                                    <button
                                        onClick={() => handleDeleteJob(job._id)}
                                        className="p-2 text-neutral-600 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                                <h4 className="text-lg font-bold text-white uppercase tracking-tight mb-1">{job.title}</h4>
                                <p className="text-neutral-500 text-sm italic mb-4">{job.companyName}</p>
                                <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-neutral-600">
                                        Deadline: {new Date(job.deadline).toLocaleDateString()}
                                    </div>
                                    <button className="text-indigo-500 hover:text-indigo-400">
                                        <Edit2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-neutral-800/50 border-b border-neutral-800">
                                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-neutral-500">Student</th>
                                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-neutral-500">Job Role</th>
                                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-neutral-500">Applied On</th>
                                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-neutral-500">Status</th>
                                    <th className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-neutral-500 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-800">
                                {applications.map((app) => (
                                    <tr key={app._id} className="hover:bg-neutral-800/20 transition-colors">
                                        <td className="px-6 py-5">
                                            <div className="font-bold text-white uppercase tracking-tight text-sm">{app.student?.name}</div>
                                            <div className="text-neutral-500 text-xs italic">{app.student?.branch}</div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="text-sm text-neutral-300 font-medium italic">{app.job?.title}</div>
                                            <div className="text-neutral-500 text-[10px] uppercase font-bold tracking-tighter">{app.job?.companyName}</div>
                                        </td>
                                        <td className="px-6 py-5 text-sm text-neutral-400 font-mono">
                                            {new Date(app.appliedAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${app.status === 'Selected' ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' :
                                                    app.status === 'Rejected' ? 'text-red-500 bg-red-500/10 border-red-500/20' :
                                                        app.status === 'Shortlisted' ? 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' :
                                                            'text-amber-500 bg-amber-500/10 border-amber-500/20'
                                                }`}>
                                                {app.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => handleUpdateStatus(app._id, 'Shortlisted')}
                                                    className="p-1.5 text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-all" title="Shortlist"
                                                >
                                                    <Clock size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleUpdateStatus(app._id, 'Selected')}
                                                    className="p-1.5 text-emerald-500 hover:bg-emerald-500/10 rounded-lg transition-all" title="Select"
                                                >
                                                    <CheckCircle2 size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleUpdateStatus(app._id, 'Rejected')}
                                                    className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg transition-all" title="Reject"
                                                >
                                                    <XCircle size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Modal Backdrop */}
            {showJobModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowJobModal(false)}></div>
                    <div className="relative bg-neutral-900 border border-neutral-800 w-full max-w-xl p-8 rounded-3xl shadow-2xl animate-in zoom-in-95 duration-200">
                        <h2 className="text-2xl font-black text-white mb-6 uppercase tracking-tighter">Create New Job Posting</h2>
                        <form onSubmit={handeCreateJob} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    placeholder="Job Title"
                                    required
                                    className="bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 w-full"
                                    value={newJob.title}
                                    onChange={e => setNewJob({ ...newJob, title: e.target.value })}
                                />
                                <input
                                    placeholder="Company Name"
                                    required
                                    className="bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 w-full"
                                    value={newJob.companyName}
                                    onChange={e => setNewJob({ ...newJob, companyName: e.target.value })}
                                />
                            </div>
                            <textarea
                                placeholder="Job Description"
                                required
                                rows="3"
                                className="bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 w-full"
                                value={newJob.description}
                                onChange={e => setNewJob({ ...newJob, description: e.target.value })}
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    placeholder="Location"
                                    className="bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 w-full"
                                    value={newJob.location}
                                    onChange={e => setNewJob({ ...newJob, location: e.target.value })}
                                />
                                <input
                                    placeholder="Salary (e.g. 12 LPA)"
                                    className="bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 w-full"
                                    value={newJob.salary}
                                    onChange={e => setNewJob({ ...newJob, salary: e.target.value })}
                                />
                            </div>
                            <input
                                placeholder="Requirements (comma separated)"
                                className="bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 w-full"
                                value={newJob.requirements}
                                onChange={e => setNewJob({ ...newJob, requirements: e.target.value })}
                            />
                            <div>
                                <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest ml-1 mb-1 block">Deadline</label>
                                <input
                                    type="date"
                                    required
                                    className="bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 w-full color-scheme-dark"
                                    value={newJob.deadline}
                                    onChange={e => setNewJob({ ...newJob, deadline: e.target.value })}
                                />
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowJobModal(false)}
                                    className="flex-1 px-4 py-3 rounded-xl border border-neutral-800 text-neutral-400 font-bold uppercase tracking-widest text-xs hover:bg-neutral-800 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-indigo-500/20 transition-all uppercase tracking-widest text-xs"
                                >
                                    Post Job
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
