import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, CheckCircle2, Clock, XCircle, ChevronRight, Briefcase,ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const res = await api.get('/applications/my');
                setApplications(res.data.data);
            } catch (err) {
                console.error('Failed to fetch applications');
            } finally {
                setLoading(false);
            }
        };
        fetchApplications();
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Selected': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
            case 'Rejected': return 'text-red-500 bg-red-500/10 border-red-500/20';
            case 'Shortlisted': return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
            default: return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Selected': return <CheckCircle2 size={16} />;
            case 'Rejected': return <XCircle size={16} />;
            default: return <Clock size={16} />;
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-10">
                <h1 className="text-4xl font-black text-white mb-2">My Applications</h1>
                <p className="text-neutral-400">Track the status of your various job applications here.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Profile Card */}
                <div className="lg:col-span-1">
                    <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sticky top-24">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-20 h-20 bg-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-indigo-500/20">
                                <span className="text-2xl font-black text-white">{user?.name?.charAt(0)}</span>
                            </div>
                            <h2 className="text-xl font-bold text-white uppercase tracking-tight">{user?.name}</h2>
                            <p className="text-neutral-500 text-sm mb-6">{user?.email}</p>

                            <div className="w-full space-y-4 pt-6 border-t border-neutral-800">
                                <div className="flex justify-between items-center px-2">
                                    <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Branch</span>
                                    <span className="text-sm text-neutral-300 font-medium italic">{user?.branch}</span>
                                </div>
                                <div className="flex justify-between items-center px-2">
                                    <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Graduating</span>
                                    <span className="text-sm text-neutral-300 font-medium italic">{user?.graduationYear}</span>
                                </div>
                            </div>

                            <Link
                                to="/jobs"
                                className="w-full mt-8 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 group"
                            >
                                Browse Jobs <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Applications List */}
                <div className="lg:col-span-3 space-y-4">
                    {loading ? (
                        [1, 2].map(i => (
                            <div key={i} className="h-24 bg-neutral-900 border border-neutral-800 rounded-2xl animate-pulse"></div>
                        ))
                    ) : applications.length > 0 ? (
                        applications.map((app) => (
                            <div
                                key={app._id}
                                className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 hover:border-neutral-700 transition-all group flex flex-col md:flex-row md:items-center justify-between gap-4"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="bg-neutral-800 p-3 rounded-xl">
                                        <Briefcase className="text-neutral-400" size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors uppercase tracking-tight">
                                            {app.job?.title}
                                        </h3>
                                        <p className="text-neutral-500 text-sm italic">{app.job?.companyName}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6">
                                    <div className="hidden md:block text-right">
                                        <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Applied on</p>
                                        <p className="text-sm text-neutral-300 font-medium italic">
                                            {new Date(app.appliedAt).toLocaleDateString()}
                                        </p>
                                    </div>

                                    <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-black uppercase tracking-widest ${getStatusColor(app.status)}`}>
                                        {getStatusIcon(app.status)}
                                        {app.status}
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="py-20 bg-neutral-900 border border-dashed border-neutral-800 rounded-3xl text-center">
                            <Briefcase size={40} className="mx-auto text-neutral-700 mb-4" />
                            <h3 className="text-xl font-bold text-white uppercase tracking-wider">No applications yet</h3>
                            <p className="text-neutral-500 mt-2 mb-6">Start your career journey by applying for some exciting roles.</p>
                            <Link
                                to="/jobs"
                                className="inline-flex items-center gap-2 text-indigo-500 font-bold hover:text-indigo-400 transition-colors uppercase tracking-widest text-xs border-b border-indigo-500/20 pb-1"
                            >
                                Explore Current Jobs <ArrowRight size={14} />
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
