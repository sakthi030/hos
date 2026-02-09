import React, { createContext, useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, AlertCircle, Info } from 'lucide-react';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const showToast = (message, type = 'success', duration = 3000) => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);

        setTimeout(() => {
            removeToast(id);
        }, duration);
    };

    const removeToast = (id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div className="toast-container">
                <AnimatePresence>
                    {toasts.map(toast => (
                        <Toast key={toast.id} {...toast} onClose={() => removeToast(toast.id)} />
                    ))}
                </AnimatePresence>
            </div>
            <style jsx>{`
                .toast-container {
                    position: fixed;
                    top: 20px;
                    left: 50%;
                    transform: translateX(-50%);
                    z-index: 5000;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    width: 90%;
                    max-width: 400px;
                    pointer-events: none;
                }
            `}</style>
        </ToastContext.Provider>
    );
};

const Toast = ({ message, type, onClose }) => {
    const icons = {
        success: <CheckCircle2 size={20} color="#10b981" />,
        error: <XCircle size={20} color="#ef4444" />,
        warning: <AlertCircle size={20} color="#f59e0b" />,
        info: <Info size={20} color="#3b82f6" />
    };

    const bgColors = {
        success: '#ecfdf5',
        error: '#fef2f2',
        warning: '#fffbeb',
        info: '#eff6ff'
    };

    const borderColors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            layout
            className="toast glass"
            style={{
                background: bgColors[type] || 'white',
                borderLeft: `4px solid ${borderColors[type] || '#ccc'}`
            }}
        >
            <div className="toast-icon">{icons[type]}</div>
            <p className="toast-message">{message}</p>

            <style jsx>{`
                .toast {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 16px;
                    border-radius: 12px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                    pointer-events: auto;
                    width: 100%;
                }
                .toast-message {
                    margin: 0;
                    font-size: 14px;
                    font-weight: 600;
                    color: var(--text-main);
                }
            `}</style>
        </motion.div>
    );
};
