import { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { Loader2, Plus, X, ListPlus } from 'lucide-react';
import Modal from '../../components/ui/Modal';

const ClientRequests = () => {
    const [requests, setRequests] = useState([]);
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        service: '',
        description: '',
    });

    const fetchData = async () => {
        try {
            const [reqRes, srvRes] = await Promise.all([
                api.get('/service-requests'),
                api.get('/services')
            ]);
            setRequests(reqRes.data.requests);
            setServices(srvRes.data.services);
        } catch (err) {
            toast.error('Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/service-requests', formData);
            toast.success('Service requested successfully');
            setIsModalOpen(false);
            setFormData({ service: '', description: '' });
            fetchData();
        } catch (err) {
            toast.error('Failed to submit request');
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
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-jira-text">My Service Requests</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-jira-blue text-white px-3 py-1.5 rounded-sm font-medium hover:bg-jira-blue-hover transition"
                >
                    <ListPlus className="w-4 h-4" />
                    Request Service
                </button>
            </div>

            <div className="bg-jira-surface rounded-sm border border-jira-border shadow-[var(--shadow-jira-card)] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-jira-border text-[12px] uppercase tracking-wider text-jira-text-subtle font-bold">
                                <th className="px-6 py-3">Service</th>
                                <th className="px-6 py-3">Description</th>
                                <th className="px-6 py-3">Date</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Project</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {requests.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center">
                                        <div className="flex flex-col items-center gap-3">
                                            <div className="w-16 h-16 bg-blue-50 text-blue-400 rounded-full flex items-center justify-center">
                                                <ListPlus className="w-8 h-8" />
                                            </div>
                                            <p className="text-gray-500 font-medium text-lg mt-2">No service requests yet.</p>
                                            <button onClick={() => setIsModalOpen(true)} className="text-blue-600 font-medium hover:underline">Click here to request a new service</button>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                requests.map((r) => (
                                    <tr key={r._id} className="hover:bg-gray-50/50 transition-colors border-b border-jira-border last:border-0 text-sm text-jira-text">
                                        <td className="px-6 py-3 font-semibold">{r.service?.name}</td>
                                        <td className="px-6 py-3 text-jira-text-subtle">{r.description || '—'}</td>
                                        <td className="px-6 py-3 text-jira-text-subtle">{new Date(r.createdAt).toLocaleDateString()}</td>
                                        <td className="px-6 py-3">
                                            <span className={`inline-flex px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wide border ${r.status === 'pending' ? 'bg-gray-200 text-gray-600 border-gray-300' :
                                                r.status === 'approved' ? 'bg-jira-success-bg text-jira-success border-jira-success/20' :
                                                    'bg-red-50 text-jira-danger border-jira-danger/20'
                                                }`}>
                                                {r.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-3 text-sm font-medium text-jira-blue-text">
                                            {r.project ? r.project.name : '—'}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Request New Service"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Service *</label>
                        <select
                            required
                            value={formData.service}
                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                            className="w-full border border-gray-300 rounded-sm px-4 py-2 focus:ring-2 focus:ring-jira-blue focus:border-jira-blue outline-none bg-white transition-all text-gray-800 font-medium"
                        >
                            <option value="" className="text-gray-400">Choose from available services...</option>
                            {services.map((s) => (
                                <option key={s._id} value={s._id}>{s.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Project Details</label>
                        <textarea
                            rows="4"
                            placeholder="Briefly describe what you need..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full border border-gray-300 rounded-sm px-4 py-2 focus:ring-2 focus:ring-jira-blue focus:border-jira-blue outline-none transition-all resize-none text-gray-800"
                        />
                    </div>
                    <div className="pt-4 pb-2 border-t border-jira-border mt-6 flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="px-4 py-1.5 text-jira-text font-medium hover:bg-gray-100 rounded-sm transition text-sm"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-1.5 bg-jira-blue text-white font-medium hover:bg-jira-blue-hover rounded-sm transition text-sm"
                        >
                            Submit Request
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default ClientRequests;
