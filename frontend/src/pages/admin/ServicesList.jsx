import { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { Plus, Edit2, Trash2, Loader2, X } from 'lucide-react';
import Modal from '../../components/ui/Modal';
import ConfirmModal from '../../components/ui/ConfirmModal';

const ServicesList = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [serviceToDelete, setServiceToDelete] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        isActive: true,
    });

    const fetchServices = async () => {
        try {
            const res = await api.get('/services');
            setServices(res.data.services);
        } catch (err) {
            toast.error('Failed to load services');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchServices();
    }, []);

    const handleOpenModal = (service = null) => {
        setEditingService(service);
        if (service) {
            setFormData({
                name: service.name,
                description: service.description || '',
                isActive: service.isActive,
            });
        } else {
            setFormData({
                name: '',
                description: '',
                isActive: true,
            });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingService) {
                await api.put(`/services/${editingService._id}`, formData);
                toast.success('Service updated successfully');
            } else {
                await api.post('/services', formData);
                toast.success('Service created successfully');
            }
            setIsModalOpen(false);
            fetchServices();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Action failed');
        }
    };

    const handleDelete = (id) => {
        setServiceToDelete(id);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (!serviceToDelete) return;
        try {
            await api.delete(`/services/${serviceToDelete}`);
            toast.success('Service deleted');
            fetchServices();
        } catch (err) {
            toast.error('Deletion failed');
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
                <h2 className="text-2xl font-semibold text-jira-text">Services Management</h2>
                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center gap-2 bg-jira-blue text-white px-3 py-1.5 rounded-sm font-medium hover:bg-jira-blue-hover transition"
                >
                    <Plus className="w-4 h-4" />
                    Add Service
                </button>
            </div>

            <div className="bg-jira-surface rounded-sm border border-jira-border shadow-[var(--shadow-jira-card)] overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50 border-b border-jira-border text-[12px] uppercase tracking-wider text-jira-text-subtle font-bold">
                            <th className="px-6 py-3 w-1/4">Name</th>
                            <th className="px-6 py-3 w-2/4">Description</th>
                            <th className="px-6 py-3 w-1/4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {services.length === 0 ? (
                            <tr>
                                <td colSpan="3" className="px-6 py-8 text-center text-gray-500">
                                    No services found.
                                </td>
                            </tr>
                        ) : (
                            services.map((s) => (
                                <tr key={s._id} className="hover:bg-gray-50/50 transition-colors border-b border-jira-border last:border-0 text-sm text-jira-text">
                                    <td className="px-6 py-3 font-semibold">{s.name}</td>
                                    <td className="px-6 py-3 text-jira-text-subtle">{s.description || '—'}</td>
                                    <td className="px-6 py-3 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => handleOpenModal(s)}
                                                className="p-2 text-jira-text-subtle hover:text-jira-blue hover:bg-jira-blue-light rounded transition"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(s._id)}
                                                className="p-2 text-jira-text-subtle hover:text-jira-danger hover:bg-red-50 rounded transition"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={`${editingService ? 'Edit' : 'Add'} Service`}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                        <input
                            required
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            rows="3"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                    <div className="pt-4 flex justify-end gap-2 border-t border-jira-border mt-6">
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
                            Save
                        </button>
                    </div>
                </form>
            </Modal>

            <ConfirmModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={confirmDelete}
                title="Delete Service"
                message="Are you sure you want to delete this service? This action cannot be undone."
                type="danger"
                confirmText="Delete"
            />
        </div>
    );
};

export default ServicesList;
