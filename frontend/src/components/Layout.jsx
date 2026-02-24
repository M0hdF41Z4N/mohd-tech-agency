import { Toaster } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
    const { user } = useAuth();

    return (
        <div className="flex flex-col h-screen bg-jira-bg font-sans">
            {/* Top Navigation Bar - Jira Style */}
            <header className="bg-jira-blue h-14 flex items-center justify-between px-6 shrink-0 z-10 text-white shrink-0">
                <div className="flex items-center gap-6">
                    <h1 className="text-lg font-bold tracking-tight">Mohd Tech</h1>
                    <span className="text-sm border-l border-white/20 pl-6 capitalize font-medium opacity-90">
                        {user?.role} Portal
                    </span>
                </div>

                <div className="flex items-center gap-4">
                    <div className="h-8 w-8 rounded-full bg-white/20 hover:bg-white/30 cursor-pointer flex items-center justify-center text-white font-bold transition-colors">
                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Minimal Light Sidebar */}
                <Sidebar role={user?.role} />

                {/* Main Content Area */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-jira-bg p-8">
                    <div className="max-w-[1200px] mx-auto">
                        {children}
                    </div>
                </main>
            </div>
            <Toaster position="top-right" />
        </div>
    );
};

export default Layout;
