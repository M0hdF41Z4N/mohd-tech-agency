import { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { Loader2, Plus, Edit2, Trash2, X, Users, CheckCircle } from 'lucide-react';
import Modal from '../../components/ui/Modal';
import ConfirmModal from '../../components/ui/ConfirmModal';

const ProjectsAdmin = () => {
    const [projects, setProjects] = useState([]);
    const [clients, setClients] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [projectToDelete, setProjectToDelete] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        client: '',
        assignedEmployees: [],
        status: 'pending',
    });

    const fetchData = async () => {
        try {
            const [projRes, clientRes, empRes] = await Promise.all([
                api.get('/projects'),
                api.get('/admin/users?role=client'),
                api.get('/admin/users?role=employee'),
            ]);
            setProjects(projRes.data.projects);
            setClients(clientRes.data.users);
            setEmployees(empRes.data.users);
        } catch (err) {
            toast.error('Failed to load projects');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleOpenModal = (project = null) => {
        setEditingProject(project);
        if (project) {
            setFormData({
                name: project.name,
                description: project.description || '',
                client: project.client?._id || '',
                assignedEmployees: project.assignedEmployees.map((e) => e._id),
                status: project.status,
            });
        } else {
            setFormData({
                name: '',
                description: '',
                client: '',
                assignedEmployees: [],
                status: 'pending',
            });
        }
        setIsModalOpen(true);
    };

    const handleEmployeeToggle = (empId) => {
        setFormData((prev) => {
            const isSelected = prev.assignedEmployees.includes(empId);
            if (isSelected) {
                return { ...prev, assignedEmployees: prev.assignedEmployees.filter((id) => id !== empId) };
            } else {
                return { ...prev, assignedEmployees: [...prev.assignedEmployees, empId] };
            }
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingProject) {
                await api.put(`/projects/${editingProject._id}`, formData);
                toast.success('Project updated');
            } else {
                await api.post('/projects', formData);
                toast.success('Project created');
            }
            setIsModalOpen(false);
            fetchData();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Save failed');
        }
    };

    const handleDelete = (id) => {
        setProjectToDelete(id);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (!projectToDelete) return;
        try {
            await api.delete(`/projects/${projectToDelete}`);
            toast.success('Project deleted');
            fetchData();
        } catch (err) {
            toast.error('Deletion failed');
        }
    };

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
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-jira-text">Projects Management</h2>
                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center gap-2 bg-jira-blue text-white px-3 py-1.5 rounded-sm font-medium hover:bg-jira-blue-hover transition"
                >
                    <Plus className="w-4 h-4" />
                    Create Project
                </button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {projects.map((p) => (
                    <div key={p._id} className="bg-jira-surface rounded-sm border border-jira-border shadow-[var(--shadow-jira-card)] p-5 flex flex-col transition hover:shadow-md">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-[16px] font-semibold text-jira-text mb-1 hover:underline cursor-pointer">{p.name}</h3>
                                <p className="text-sm text-jira-text-subtle line-clamp-2">{p.description}</p>
                            </div>
                            <span className={getStatusBadge(p.status)}>{p.status.replace('-', ' ')}</span>
                        </div>

                        <div className="mt-auto space-y-4">
                            <div className="border-t border-jira-border pt-4 grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-[11px] uppercase tracking-wide font-bold text-jira-text-subtle mb-1">Client</p>
                                    <p className="text-sm text-jira-text font-medium">{p.client?.name || '—'}</p>
                                    <p className="text-[12px] text-jira-text-subtle">{p.client?.companyName}</p>
                                </div>
                                <div>
                                    <p className="text-[11px] uppercase tracking-wide font-bold text-jira-text-subtle mb-1">Assigned Team</p>
                                    <div className="flex -space-x-1.5 overflow-hidden">
                                        {p.assignedEmployees.length > 0 ? (
                                            p.assignedEmployees.map((emp) => (
                                                <div key={emp._id} title={emp.name} className="inline-block h-7 w-7 rounded-sm ring-2 ring-white bg-jira-bg text-jira-text flex items-center justify-center text-[11px] font-bold border border-jira-border">
                                                    {emp.name.charAt(0).toUpperCase()}
                                                </div>
                                            ))
                                        ) : (
                                            <span className="text-[12px] text-jira-text-subtle">None assigned</span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    onClick={() => handleOpenModal(p)}
                                    className="px-3 py-1.5 text-[13px] text-jira-text-subtle bg-gray-100/50 hover:bg-gray-200 rounded-sm font-medium transition"
                                >
                                    Edit details
                                </button>
                                <button
                                    onClick={() => handleDelete(p._id)}
                                    className="px-3 py-1.5 text-[13px] text-jira-danger hover:bg-red-50 rounded-sm font-medium transition"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                {projects.length === 0 && (
                    <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-2xl border border-dashed border-gray-200">
                        No projects found. Create your first project above.
                    </div>
                )}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={`${editingProject ? 'Edit' : 'Create'} Project`}
            >
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Project Name *</label>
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

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Client *</label>
                            <select
                                required
                                value={formData.client}
                                onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white font-medium"
                            >
                                <option value="">Select a client</option>
                                {clients.map((c) => (
                                    <option key={c._id} value={c._id}>{c.name} ({c.companyName || 'No Company'})</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                            <select
                                required
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white font-medium"
                            >
                                <option value="pending">Pending</option>
                                <option value="in-progress">In Progress</option>
                                <option value="completed">Completed</option>
                                <option value="on-hold">On Hold</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Assign Employees</label>
                        <div className="border border-gray-200 rounded p-3 max-h-48 overflow-y-auto space-y-2 bg-gray-50/50">
                            {employees.map((emp) => {
                                const isSelected = formData.assignedEmployees.includes(emp._id);
                                return (
                                    <div
                                        key={emp._id}
                                        onClick={() => handleEmployeeToggle(emp._id)}
                                        className={`flex items-center gap-3 p-2 rounded cursor-pointer transition border ${isSelected ? 'bg-jira-blue-light border-jira-blue/20 text-jira-text' : 'bg-white border-transparent hover:border-gray-200 text-gray-700'
                                            }`}
                                    >
                                        <div className={`w-5 h-5 rounded flex items-center justify-center border ${isSelected ? 'bg-jira-blue border-jira-blue' : 'bg-white border-gray-300'
                                            }`}>
                                            {isSelected && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold">{emp.name}</p>
                                            <p className="text-xs opacity-80">{emp.designation || 'Employee'}</p>
                                        </div>
                                    </div>
                                )
                            })}
                            {employees.length === 0 && (
                                <p className="text-sm text-gray-500 text-center py-2">No employees available.</p>
                            )}
                        </div>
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
                            Save Project
                        </button>
                    </div>
                </form>
            </Modal>

            <ConfirmModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={confirmDelete}
                title="Delete Project"
                message="Are you sure you want to delete this project? This action cannot be undone."
                type="danger"
                confirmText="Delete"
            />
        </div>
    );
};

export default ProjectsAdmin;
