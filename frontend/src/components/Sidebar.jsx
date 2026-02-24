import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    Users, Briefcase, FileText, Send, LayoutDashboard,
    Settings, LogOut, Code, UserCircle
} from 'lucide-react';

const Sidebar = ({ role }) => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navs = {
        admin: [
            { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
            { name: 'Employees', path: '/admin/employees', icon: Users },
            { name: 'Clients', path: '/admin/clients', icon: Briefcase },
            { name: 'Services', path: '/admin/services', icon: Code },
            { name: 'Projects', path: '/admin/projects', icon: FileText },
            { name: 'Requests', path: '/admin/requests', icon: Settings },
            { name: 'Messages', path: '/messages', icon: Send },
        ],
        employee: [
            { name: 'My Projects', path: '/employee', icon: FileText },
            { name: 'Messages', path: '/messages', icon: Send },
        ],
        client: [
            { name: 'My Projects', path: '/client', icon: FileText },
            { name: 'Service Requests', path: '/client/requests', icon: Settings },
            { name: 'Messages', path: '/messages', icon: Send },
        ],
    };

    const links = navs[role] || [];

    return (
        <div className="w-64 bg-jira-bg text-jira-text-subtle flex flex-col h-full border-r border-jira-border shrink-0 transition-all duration-300">
            <div className="p-6 border-b border-jira-border flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-jira-blue flex items-center justify-center">
                    <Code className="text-white w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold tracking-tight text-jira-text">Mohd Tech</h2>
            </div>

            <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                {links.map((link) => {
                    const Icon = link.icon;
                    return (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            end={link.path.split('/').length <= 2}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2 rounded-sm transition-all duration-200 ${isActive
                                    ? 'bg-jira-blue-light text-jira-blue-text font-semibold'
                                    : 'text-jira-text-subtle hover:bg-gray-100/60 hover:text-jira-text'
                                }`
                            }
                        >
                            <Icon className="w-5 h-5" />
                            <span className="text-sm">{link.name}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-jira-border space-y-1">
                <NavLink
                    to="/profile"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2 rounded-sm transition-all ${isActive ? 'bg-jira-blue-light text-jira-blue-text font-semibold' : 'text-jira-text-subtle hover:bg-gray-100/60 hover:text-jira-text'
                        }`
                    }
                >
                    <UserCircle className="w-5 h-5" />
                    <span className="text-sm">Profile</span>
                </NavLink>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2 text-jira-text-subtle hover:bg-red-50 hover:text-jira-danger rounded-sm transition-all text-left"
                >
                    <LogOut className="w-5 h-5" />
                    <span className="text-sm">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
