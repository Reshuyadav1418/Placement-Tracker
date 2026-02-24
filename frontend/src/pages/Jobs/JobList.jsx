import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Briefcase, MapPin, DollarSign, Calendar, Search, Building2, Filter, ArrowRight } from 'lucide-react';

const JobList = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [applyingId, setApplyingId] = useState(null);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await api.get('/jobs');
            setJobs(res.data.data);
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to fetch jobs' });
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async (jobId) => {
        setApplyingId(jobId);
        setMessage({ type: '', text: '' });
        try {
            await api.post(`/applications/${jobId}`);
            setMessage({ type: 'success', text: 'Applied successfully!' });
            // Clear message after 3 seconds
            setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        } catch (err) {
            setMessage({
                type: 'error',
                text: err.response?.data?.message || 'Failed to apply'
            });
        } finally {
            setApplyingId(null);
        }
    };

    const filteredJobs = jobs.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.companyName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-white mb-2">Available Opportunities</h1>
                    <p className="text-neutral-400">Find and apply to the best roles from top companies.</p>
                </div>

                <div className="relative max-w-md w-full">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                        <Search size={18} />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-3 bg-neutral-900 border border-neutral-800 rounded-2xl text-neutral-200 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all shadow-xl shadow-black/20"
                        placeholder="Search by role or company..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {message.text && (
                <div className={`mb-6 p-4 rounded-2xl border ${message.type === 'success'
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
                        : 'bg-red-500/10 border-red-500/20 text-red-500'
                    } flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300`}>
                    <div className={`w-2 h-2 rounded-full ${message.type === 'success' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                    {message.text}
                </div>
            )}

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-64 bg-neutral-900/50 border border-neutral-800 rounded-3xl animate-pulse"></div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredJobs.length > 0 ? (
                        filteredJobs.map((job) => (
                            <div
                                key={job._id}
                                className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 hover:border-indigo-500/50 transition-all group relative overflow-hidden flex flex-col h-full"
                            >
                                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <Building2 size={80} />
                                </div>

                                <div className="flex justify-between items-start mb-4">
                                    <div className="bg-indigo-600/10 p-2.5 rounded-xl border border-indigo-500/20">
                                        <Building2 className="text-indigo-500" size={24} />
                                    </div>
                                    <div className="bg-neutral-800 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                                        {new Date(job.deadline).toLocaleDateString()}
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors uppercase tracking-tight">
                                    {job.title}
                                </h3>
                                <p className="text-neutral-400 font-medium mb-4 flex items-center gap-1.5 italic">
                                    at {job.companyName}
                                </p>

                                <div className="space-y-3 mb-6 flex-grow">
                                    <div className="flex items-center gap-2 text-sm text-neutral-500">
                                        <MapPin size={16} className="text-neutral-600" />
                                        {job.location}
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-neutral-500 uppercase font-mono tracking-tighter">
                                        <DollarSign size={16} className="text-neutral-600" />
                                        {job.salary}
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-neutral-800/50 mt-auto flex items-center justify-between">
                                    <button
                                        onClick={() => handleApply(job._id)}
                                        disabled={applyingId === job._id}
                                        className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 group/btn disabled:opacity-50"
                                    >
                                        {applyingId === job._id ? (
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        ) : (
                                            <>
                                                Apply Now <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-20 text-center">
                            <div className="inline-flex p-6 bg-neutral-900 border border-neutral-800 rounded-full mb-4">
                                <Search size={40} className="text-neutral-700" />
                            </div>
                            <h3 className="text-xl font-bold text-white uppercase tracking-wider">No matching jobs found</h3>
                            <p className="text-neutral-500 mt-2">Try adjusting your filters or search terms.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default JobList;
