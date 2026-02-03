import React from 'react';

const Toast = ({ message, type = 'success', onClose }) => {
    React.useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
        warning: '⚠'
    };

    const colors = {
        success: 'bg-green-50 border-green-500 text-green-800',
        error: 'bg-red-50 border-red-500 text-red-800',
        info: 'bg-blue-50 border-blue-500 text-blue-800',
        warning: 'bg-yellow-50 border-yellow-500 text-yellow-800'
    };

    return (
        <div className={`fixed top-4 right-4 z-50 animate-slideDown`}>
            <div className={`${colors[type]} px-6 py-4 rounded-xl border-l-4 shadow-2xl backdrop-blur-sm bg-opacity-95 min-w-[300px] max-w-md`}>
                <div className="flex items-center gap-3">
                    <span className="text-2xl">{icons[type]}</span>
                    <p className="font-medium">{message}</p>
                    <button onClick={onClose} className="ml-auto text-gray-500 hover:text-gray-700 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Toast;
