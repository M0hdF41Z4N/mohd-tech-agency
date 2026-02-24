import Modal from './Modal';

const ConfirmModal = ({
    isOpen,
    onClose,
    onConfirm,
    title = 'Confirm Action',
    message = 'Are you sure you want to proceed?',
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    type = 'primary' // 'primary' | 'danger'
}) => {
    const footer = (
        <div className="flex gap-2">
            <button
                onClick={onClose}
                className="px-4 py-1.5 text-jira-text font-medium hover:bg-gray-100 rounded-sm transition text-sm"
            >
                {cancelText}
            </button>
            <button
                onClick={() => {
                    onConfirm();
                    onClose();
                }}
                className={`px-4 py-1.5 text-white font-medium rounded-sm transition text-sm ${type === 'danger'
                        ? 'bg-jira-danger hover:bg-red-700'
                        : 'bg-jira-blue hover:bg-jira-blue-hover'
                    }`}
            >
                {confirmText}
            </button>
        </div>
    );

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title} footer={footer}>
            <p className="text-jira-text">{message}</p>
        </Modal>
    );
};

export default ConfirmModal;
