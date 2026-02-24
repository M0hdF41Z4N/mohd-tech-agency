import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, AlertCircle, Loader2 } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { login, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        // If user is already logged in, redirect them based on their role
        if (user) {
            if (user.role === 'admin') navigate('/admin');
            if (user.role === 'employee') navigate('/employee');
            if (user.role === 'client') navigate('/client');
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        const result = await login(email, password);

        setIsSubmitting(false);

        if (result.success) {
            if (result.role === 'admin') navigate('/admin');
            if (result.role === 'employee') navigate('/employee');
            if (result.role === 'client') navigate('/client');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-jira-bg py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-jira-surface p-8 rounded-sm shadow-[var(--shadow-jira-card)] border border-jira-border">
                <div>
                    <h2 className="mt-2 text-center text-3xl font-semibold text-jira-text tracking-tight">
                        Welcome back
                    </h2>
                    <p className="mt-2 text-center text-sm text-jira-text-subtle">
                        Sign in to access your portal
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {error && (
                        <div className="bg-red-50 text-jira-danger p-3 rounded-sm flex items-center text-sm border border-jira-danger/20">
                            <AlertCircle className="w-5 h-5 mr-2" />
                            {error}
                        </div>
                    )}

                    <div className="rounded-sm space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-jira-text mb-1">Email address</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-4 w-4 text-jira-text-subtle" />
                                </div>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="appearance-none block w-full pl-9 px-3 py-2 border border-jira-border rounded-sm focus:outline-none focus:ring-2 focus:ring-jira-blue focus:border-jira-blue transition-colors text-sm text-jira-text bg-white"
                                    placeholder="admin@mohd.tech"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-jira-text mb-1">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-4 w-4 text-jira-text-subtle" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="appearance-none block w-full pl-9 px-3 py-2 border border-jira-border rounded-sm focus:outline-none focus:ring-2 focus:ring-jira-blue focus:border-jira-blue transition-colors text-sm text-jira-text bg-white"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-sm text-white bg-jira-blue hover:bg-jira-blue-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-jira-blue transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" />
                                    Signing in...
                                </>
                            ) : (
                                'Sign in'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
