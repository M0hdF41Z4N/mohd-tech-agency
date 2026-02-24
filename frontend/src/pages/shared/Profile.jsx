import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { Loader2, User, Mail, Phone, Building, Briefcase, Lock } from 'lucide-react';

const Profile = () => {
    const { user, setUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        companyName: '',
        designation: '',
        password: '',
    });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                phone: user.phone || '',
                companyName: user.companyName || '',
                designation: user.designation || '',
                password: '', // Kept empty unless they want to change it
            });
        }
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Clean payload (don't send empty password)
        const payload = { ...formData };
        if (!payload.password) delete payload.password;

        try {
            const res = await api.put('/auth/me', payload);
            setUser(res.data.user);

            // Update local storage
            const token = localStorage.getItem('token');
            localStorage.setItem('user', JSON.stringify(res.data.user));

            toast.success('Profile updated successfully');
            setFormData(prev => ({ ...prev, password: '' })); // clear password field
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="max-w-2xl mx-auto py-8 animate-in fade-in duration-500">
            <div className="bg-jira-surface rounded-sm shadow-[var(--shadow-jira-card)] border border-jira-border overflow-hidden">

                {/* Banner */}
                <div className="h-32 bg-gradient-to-r from-jira-blue to-jira-blue-text relative border-b border-jira-border">
                    <div className="absolute -bottom-16 left-8 flex items-end">
                        <div className="w-32 h-32 bg-jira-surface rounded shadow-sm flex items-center justify-center p-2 border-2 border-jira-surface">
                            <div className="w-full h-full bg-jira-blue-light text-jira-blue-text rounded flex items-center justify-center text-4xl font-bold">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                        </div>
                        <div className="ml-6 mb-2">
                            <h2 className="text-2xl font-semibold text-jira-text">{user.name}</h2>
                            <p className="text-[12px] font-bold text-jira-text-subtle uppercase tracking-wider flex items-center gap-1.5 mt-1">
                                {user.role} Account
                            </p>
                        </div>
                    </div>
                </div>

                {/* Form Container */}
                <div className="pt-24 px-8 pb-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div className="space-y-1.5">
                                <label className="flex items-center gap-2 text-sm font-medium text-jira-text">
                                    <User className="w-4 h-4 text-gray-400" /> Full Name
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full border border-jira-border rounded-sm px-4 py-2 bg-white focus:bg-white focus:ring-2 focus:ring-jira-blue focus:border-jira-blue outline-none transition-all text-sm font-medium text-jira-text"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="flex items-center gap-2 text-sm font-medium text-jira-text-subtle">
                                    <Mail className="w-4 h-4 text-gray-400" /> Email Address (Read-only)
                                </label>
                                <input
                                    type="email"
                                    disabled
                                    value={user.email}
                                    className="w-full border border-jira-border rounded-sm px-4 py-2 bg-gray-50 text-jira-text-subtle cursor-not-allowed outline-none text-sm font-medium"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="flex items-center gap-2 text-sm font-medium text-jira-text">
                                    <Phone className="w-4 h-4 text-gray-400" /> Contact Number
                                </label>
                                <input
                                    type="text"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className="w-full border border-jira-border rounded-sm px-4 py-2 bg-white focus:bg-white focus:ring-2 focus:ring-jira-blue focus:border-jira-blue outline-none transition-all text-sm font-medium text-jira-text"
                                    placeholder="+1 234 567 890"
                                />
                            </div>

                            {user.role === 'client' && (
                                <div className="space-y-1.5">
                                    <label className="flex items-center gap-2 text-sm font-medium text-jira-text">
                                        <Building className="w-4 h-4 text-gray-400" /> Company Name
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.companyName}
                                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                        className="w-full border border-jira-border rounded-sm px-4 py-2 bg-white focus:bg-white focus:ring-2 focus:ring-jira-blue focus:border-jira-blue outline-none transition-all text-sm font-medium text-jira-text"
                                    />
                                </div>
                            )}

                            {user.role === 'employee' && (
                                <div className="space-y-1.5">
                                    <label className="flex items-center gap-2 text-sm font-medium text-jira-text">
                                        <Briefcase className="w-4 h-4 text-gray-400" /> Job Designation
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.designation}
                                        onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                                        className="w-full border border-jira-border rounded-sm px-4 py-2 bg-white focus:bg-white focus:ring-2 focus:ring-jira-blue focus:border-jira-blue outline-none transition-all text-sm font-medium text-jira-text"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="pt-6 border-t border-jira-border mt-6">
                            <div className="space-y-1.5 md:w-1/2">
                                <label className="flex items-center gap-2 text-sm font-medium text-jira-text mb-2">
                                    <Lock className="w-4 h-4 text-gray-400" /> Change Password
                                    <span className="text-xs font-normal text-jira-text-subtle ml-auto">(Leave blank to keep current)</span>
                                </label>
                                <input
                                    type="password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="w-full border border-jira-border rounded-sm px-4 py-2 bg-white focus:bg-white focus:ring-2 focus:ring-jira-blue focus:border-jira-blue outline-none transition-all text-sm font-medium text-jira-text"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="pt-4 flex justify-end">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex items-center justify-center min-w-[140px] px-4 py-1.5 bg-jira-blue text-white rounded-sm font-medium hover:bg-jira-blue-hover transition disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    'Save Changes'
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
