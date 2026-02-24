import { useState, useEffect } from 'react';
import api from '../../services/api';
import { StatCard } from '../../components/StatCard';
import { Users, Briefcase, FileText, Settings, Loader2 } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/admin/stats');
                setStats(res.data.stats);
            } catch (err) {
                setError('Failed to load dashboard statistics.');
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            </div>
        );
    }

    if (error) {
        return <div className="text-red-500 text-center p-4 bg-red-50 rounded-lg">{error}</div>;
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold tracking-tight text-jira-text">Dashboard Overview</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Employees"
                    value={stats.totalEmployees}
                    icon={Users}
                    colorClass="bg-blue-50 text-blue-600"
                />
                <StatCard
                    title="Total Clients"
                    value={stats.totalClients}
                    icon={Briefcase}
                    colorClass="bg-indigo-50 text-indigo-600"
                />
                <StatCard
                    title="Active Projects"
                    value={stats.totalProjects}
                    icon={FileText}
                    colorClass="bg-green-50 text-green-600"
                />
                <StatCard
                    title="Pending Requests"
                    value={stats.pendingRequests}
                    icon={Settings}
                    colorClass="bg-orange-50 text-orange-600"
                />
            </div>

            {stats.projectsByStatus && stats.projectsByStatus.length > 0 && (
                <div className="bg-jira-surface p-6 rounded-sm border border-jira-border shadow-[var(--shadow-jira-card)] mt-8">
                    <h3 className="text-sm uppercase tracking-wide font-semibold mb-6 text-jira-text-subtle border-b border-jira-border pb-2">Projects by Status</h3>
                    <div className="space-y-5">
                        {stats.projectsByStatus.map((statusItem) => (
                            <div key={statusItem._id} className="flex items-center">
                                <div className="w-32 text-sm font-medium text-jira-text capitalize">
                                    {statusItem._id.replace('-', ' ')}
                                </div>
                                <div className="flex-1 ml-4 h-3 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full ${statusItem._id === 'completed' ? 'bg-jira-success' :
                                            statusItem._id === 'pending' ? 'bg-jira-warning' :
                                                statusItem._id === 'in-progress' ? 'bg-jira-blue' :
                                                    'bg-gray-400'
                                            }`}
                                        style={{
                                            width: `${(statusItem.count / Math.max(stats.totalProjects, 1)) * 100}%`
                                        }}
                                    />
                                </div>
                                <div className="w-12 text-right text-sm font-semibold text-gray-700 ml-4">
                                    {statusItem.count}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
