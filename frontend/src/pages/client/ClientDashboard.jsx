import { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { Loader2, FileText, Briefcase, CheckCircle, Clock } from 'lucide-react';

const ClientDashboard = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProjects = async () => {
        try {
            const res = await api.get('/projects');
            setProjects(res.data.projects);
        } catch (err) {
            toast.error('Failed to load projects');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const getStatusBadge = (status) => {
        const maps = {
            'pending': 'bg-gray-200 text-gray-600 border-gray-300',
            'in-progress': 'bg-jira-blue-light text-jira-blue-text border-jira-blue/20',
            'completed': 'bg-jira-success-bg text-jira-success border-jira-success/20',
            'on-hold': 'bg-jira-warning/20 text-yellow-800 border-jira-warning/30',
        };
        return `inline-flex px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wide border ${maps[status]}`;
    };

    if (loading) {
        return (
            <div className="flex justify-center py-10">
                <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center bg-gradient-to-r from-jira-blue to-jira-blue-text p-8 rounded-sm shadow-sm border border-jira-border relative overflow-hidden">
                <div className="relative z-10 text-white space-y-2">
                    <h2 className="text-2xl font-semibold tracking-tight">Your Projects</h2>
                    <p className="text-jira-blue-light text-sm">Track and manage your ongoing and completed projects.</p>
                </div>
                <div className="absolute -right-6 -top-10 opacity-10">
                    <Briefcase className="w-48 h-48" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 pt-4">
                {projects.map((p) => (
                    <div key={p._id} className="bg-jira-surface rounded-sm border border-jira-border shadow-[var(--shadow-jira-card)] p-5 flex flex-col transition hover:shadow-md hover:border-jira-blue-light">
                        <div className="flex justify-between items-start mb-4">
                            <span className={getStatusBadge(p.status)}>{p.status.replace('-', ' ')}</span>
                        </div>

                        <h3 className="text-[16px] font-semibold text-jira-text mb-2 hover:underline cursor-pointer">{p.name}</h3>
                        <p className="text-sm text-jira-text-subtle mb-6 flex-1 line-clamp-3 leading-relaxed">{p.description}</p>

                        <div className="border-t border-jira-border pt-4 mt-auto">
                            <p className="text-[11px] text-jira-text-subtle font-bold mb-2 uppercase tracking-wide">Assigned Team</p>
                            <div className="flex -space-x-1.5 overflow-hidden">
                                {p.assignedEmployees.length > 0 ? (
                                    p.assignedEmployees.map((emp) => (
                                        <div key={emp._id} title={emp.name} className="inline-block h-8 w-8 rounded-sm ring-2 ring-white bg-jira-bg text-jira-text flex items-center justify-center text-xs font-bold border border-jira-border">
                                            {emp.name.charAt(0).toUpperCase()}
                                        </div>
                                    ))
                                ) : (
                                    <span className="text-[12px] text-jira-text-subtle px-2 py-0.5 rounded-sm bg-gray-100/50 border border-jira-border">Pending Assignment</span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
                {projects.length === 0 && (
                    <div className="col-span-full py-16 text-center text-gray-500 bg-white rounded-2xl border border-dashed border-gray-200">
                        You don't have any active projects right now. You can request a new service to start one.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ClientDashboard;
