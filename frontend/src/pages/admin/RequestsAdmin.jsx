import { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import ConfirmModal from '../../components/ui/ConfirmModal';

const RequestsAdmin = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [confirmData, setConfirmData] = useState({ isOpen: false, id: null, status: '' });

    const fetchRequests = async () => {
        try {
            const res = await api.get('/service-requests');
            setRequests(res.data.requests);
        } catch (err) {
            toast.error('Failed to load requests');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleReview = (id, status) => {
        setConfirmData({ isOpen: true, id, status });
    };

    const confirmReview = async () => {
        const { id, status } = confirmData;
        try {
            await api.put(`/service-requests/${id}/review`, { status });
            toast.success(`Request ${status} successfully`);
            fetchRequests();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Review failed');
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
            <h2 className="text-2xl font-semibold text-jira-text mb-6">Service Requests</h2>

            <div className="bg-jira-surface rounded-sm border border-jira-border shadow-[var(--shadow-jira-card)] overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50 border-b border-jira-border text-[12px] uppercase tracking-wider text-jira-text-subtle font-bold">
                            <th className="px-6 py-3">Client</th>
                            <th className="px-6 py-3">Service</th>
                            <th className="px-6 py-3">Description</th>
                            <th className="px-6 py-3">Date</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {requests.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                                    No service requests found.
                                </td>
                            </tr>
                        ) : (
                            requests.map((r) => (
                                <tr key={r._id} className="hover:bg-gray-50/50 transition-colors border-b border-jira-border last:border-0 text-sm text-jira-text">
                                    <td className="px-6 py-3">
                                        <p className="font-semibold">{r.client?.name}</p>
                                        <p className="text-[12px] text-jira-text-subtle">{r.client?.companyName}</p>
                                    </td>
                                    <td className="px-6 py-3 font-medium">{r.service?.name}</td>
                                    <td className="px-6 py-3 text-jira-text-subtle max-w-xs truncate" title={r.description}>
                                        {r.description || '—'}
                                    </td>
                                    <td className="px-6 py-3 text-jira-text-subtle">
                                        {new Date(r.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-3">
                                        <span className={`inline-flex px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wide border ${r.status === 'pending' ? 'bg-gray-200 text-gray-600 border-gray-300' :
                                            r.status === 'approved' ? 'bg-jira-success-bg text-jira-success border-jira-success/20' :
                                                'bg-red-50 text-jira-danger border-jira-danger/20'
                                            }`}>
                                            {r.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-3 text-right">
                                        {r.status === 'pending' ? (
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => handleReview(r._id, 'approved')}
                                                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100/50 hover:bg-jira-success-bg text-jira-text-subtle hover:text-jira-success rounded-sm text-xs font-bold uppercase tracking-wide transition"
                                                >
                                                    <CheckCircle className="w-3.5 h-3.5" /> Approve
                                                </button>
                                                <button
                                                    onClick={() => handleReview(r._id, 'rejected')}
                                                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100/50 hover:bg-red-50 text-jira-text-subtle hover:text-jira-danger rounded-sm text-xs font-bold uppercase tracking-wide transition"
                                                >
                                                    <XCircle className="w-3.5 h-3.5" /> Reject
                                                </button>
                                            </div>
                                        ) : (
                                            <span className="text-jira-text-subtle text-xs font-medium">
                                                Reviewed by {r.reviewedBy?.name?.split(' ')[0]}
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            <ConfirmModal
                isOpen={confirmData.isOpen}
                onClose={() => setConfirmData({ ...confirmData, isOpen: false })}
                onConfirm={confirmReview}
                title="Review Request"
                message={`Are you sure you want to mark this request as ${confirmData.status}?`}
                type={confirmData.status === 'rejected' ? 'danger' : 'primary'}
                confirmText={confirmData.status === 'approved' ? 'Approve' : 'Reject'}
            />
        </div>
    );
};

export default RequestsAdmin;
