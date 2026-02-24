export const StatCard = ({ title, value, icon: Icon, colorClass }) => {
    return (
        <div className="bg-jira-surface rounded-sm p-5 border border-jira-border shadow-[var(--shadow-jira-card)] flex items-center gap-4 hover:shadow-md transition-shadow cursor-default">
            <div className={`w-12 h-12 rounded flex items-center justify-center ${colorClass}`}>
                <Icon className="w-6 h-6" />
            </div>
            <div>
                <p className="text-xs uppercase tracking-wide font-semibold text-jira-text-subtle mb-1">{title}</p>
                <h3 className="text-2xl font-bold text-jira-text">{value}</h3>
            </div>
        </div>
    );
};
