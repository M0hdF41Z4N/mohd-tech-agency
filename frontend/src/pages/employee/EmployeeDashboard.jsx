import { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { Loader2, FileText, Briefcase } from 'lucide-react';

const EmployeeDashboard = () => {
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

    const handleStatusChange = async (id, status) => {
        try {
            await api.put(`/projects/${id}`, { status });
            toast.success('Project status updated');
            fetchProjects();
        } catch (err) {
            toast.error('Update failed');
        }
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
            <h2 className="text-2xl font-semibold text-jira-text mb-6">My Assigned Projects</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((p) => (
                    <div key={p._id} className="bg-jira-surface rounded-sm shadow-[var(--shadow-jira-card)] border border-jira-border p-5 flex flex-col transition hover:shadow-md">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-10 h-10 bg-jira-blue-light text-jira-blue-text rounded flex items-center justify-center shrink-0">
                                <FileText className="w-5 h-5" />
                            </div>
                            <select
                                value={p.status}
                                onChange={(e) => handleStatusChange(p._id, e.target.value)}
                                className={`text-[11px] font-bold uppercase tracking-wide px-2 py-1 rounded cursor-pointer appearance-none border ${p.status === 'pending' ? 'bg-gray-200 text-gray-600 border-gray-300' :
                                    p.status === 'in-progress' ? 'bg-jira-blue-light text-jira-blue-text border-jira-blue/20' :
                                        p.status === 'completed' ? 'bg-jira-success-bg text-jira-success border-jira-success/20' :
                                            'bg-jira-warning/20 text-yellow-800 border-jira-warning/30'
                                    }`}
                            >
                                <option value="pending">Pending</option>
                                <option value="in-progress">In Progress</option>
                                <option value="on-hold">On Hold</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>

                        <h3 className="text-[16px] font-semibold text-jira-text mb-1 hover:underline cursor-pointer">{p.name}</h3>
                        <p className="text-sm text-jira-text-subtle mb-4 flex-1 line-clamp-3">{p.description}</p>

                        <div className="border-t border-jira-border pt-4 mt-auto">
                            <div className="flex items-center gap-2 text-[12px] uppercase tracking-wide font-bold text-jira-text-subtle mb-1">
                                <Briefcase className="w-4 h-4 text-gray-400" /> Client: {p.client?.name}
                            </div>
                            <p className="text-xs text-gray-500">
                                Company: {p.client?.companyName || 'N/A'}
                            </p>
                        </div>
                    </div>
                ))}

                {projects.length === 0 && (
                    <div className="col-span-full py-16 text-center text-gray-500 bg-white rounded-2xl border border-dashed border-gray-200">
                        You don't have any assigned projects yet.
                    </div>
                )}
            </div>
        </div>
    );
};

export default EmployeeDashboard;
