import { useEffect } from 'react';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children, footer }) => {
    // Close on Escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-in fade-in duration-200">
            <div
                className="bg-white w-full max-w-md rounded shadow-xl border border-jira-border flex flex-col animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-jira-border">
                    <h3 className="text-lg font-semibold text-jira-text">{title}</h3>
                    <button
                        onClick={onClose}
                        className="p-1 rounded-sm hover:bg-gray-100 text-jira-text-subtle transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Body */}
                <div className="px-6 py-4 overflow-y-auto max-h-[70vh]">
                    {children}
                </div>

                {/* Footer */}
                {footer && (
                    <div className="px-6 py-4 border-t border-jira-border flex justify-end gap-2 bg-gray-50/50">
                        {footer}
                    </div>
                )}
            </div>

            {/* Backdrop click */}
            <div
                className="fixed inset-0 -z-10"
                onClick={onClose}
            />
        </div>
    );
};

export default Modal;
