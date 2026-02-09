import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Building2, MapPin, Phone, User } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const AddClinicModal = ({ isOpen, onClose, onAdd }) => {
    const [data, setData] = useState({
        name: '',
        location: '',
        address: '',
        manager: ''
    });
    const [isSuccess, setIsSuccess] = useState(false);
    const { showToast } = useToast();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (data.name && data.location) {
            setIsSuccess(true);
            // Pass data to parent
            if (onAdd) onAdd(data);

            showToast(`${data.name} added successfully!`, 'success');
            setTimeout(() => {
                onClose();
                setIsSuccess(false);
                setData({ name: '', location: '', address: '', manager: '' });
            }, 2000);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="modal-overlay"
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="modal-container glass"
                    >
                        <div className="modal-header">
                            <div className="title-with-icon">
                                <Building2 size={20} className="header-icon" />
                                <h3>Add New Clinic</h3>
                            </div>
                            <button onClick={onClose} className="close-btn"><X size={20} /></button>
                        </div>

                        <div className="modal-body">
                            {isSuccess ? (
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="success-view"
                                >
                                    <div className="success-icon-wrapper">
                                        <CheckCircle2 size={60} color="var(--primary)" />
                                    </div>
                                    <h4>Clinic Registered!</h4>
                                    <p>{data.name} is now active in the system.</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="modal-form">
                                    <div className="form-group full-width">
                                        <label>Clinic Name</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Westside Family Clinic"
                                            value={data.name}
                                            onChange={(e) => setData({ ...data, name: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Location / Area</label>
                                        <div className="input-with-icon">
                                            <MapPin size={16} />
                                            <input
                                                type="text"
                                                placeholder="e.g. Anna Nagar"
                                                value={data.location}
                                                onChange={(e) => setData({ ...data, location: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label>Manager In-Charge</label>
                                        <div className="input-with-icon">
                                            <User size={16} />
                                            <input
                                                type="text"
                                                placeholder="e.g. John Doe"
                                                value={data.manager}
                                                onChange={(e) => setData({ ...data, manager: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group full-width">
                                        <label>Full Address</label>
                                        <textarea
                                            placeholder="Enter complete street address..."
                                            value={data.address}
                                            onChange={(e) => setData({ ...data, address: e.target.value })}
                                            rows="2"
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={!data.name || !data.location}
                                        className="submit-btn"
                                    >
                                        Add Clinic
                                    </button>
                                </form>
                            )}
                        </div>

                        <style jsx>{`
                            .modal-overlay {
                                position: fixed; top: 0; left: 0; right: 0; bottom: 0;
                                background: rgba(0,0,0,0.4); z-index: 20000;
                                display: flex; align-items: center; justify-content: center;
                                padding: 20px; backdrop-filter: blur(8px);
                            }
                            .modal-container {
                                width: 100%; max-width: 420px; background: white;
                                border-radius: 32px; padding: 28px;
                                box-shadow: 0 25px 60px rgba(0,0,0,0.2);
                                border: 1px solid rgba(255,255,255,0.8);
                            }
                            .modal-header {
                                display: flex; justify-content: space-between;
                                align-items: center; margin-bottom: 24px;
                            }
                            .title-with-icon { display: flex; align-items: center; gap: 10px; }
                            .header-icon { color: var(--primary); }
                            .modal-header h3 { margin: 0; font-size: 18px; font-weight: 800; color: var(--text-main); }
                            .close-btn { background: #f1f5f9; padding: 10px; border-radius: 50%; color: #64748b; transition: all 0.2s; }
                            .close-btn:hover { background: #e2e8f0; color: #1e293b; }

                            .modal-form { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 8px; }
                            .form-group.full-width { grid-column: span 2; }
                            .form-group label {
                                display: block; font-size: 11px; font-weight: 700;
                                color: var(--text-muted); margin-bottom: 8px;
                                text-transform: uppercase; letter-spacing: 0.5px;
                            }
                            .form-group input, .form-group textarea {
                                width: 100%; padding: 14px; border-radius: 16px;
                                border: 1px solid #e2e8f0; outline: none;
                                font-size: 14px; background: #f8fafc;
                                transition: all 0.2s;
                            }
                            .form-group input:focus, .form-group textarea:focus {
                                border-color: var(--primary); background: white;
                                box-shadow: 0 0 0 4px var(--primary-light);
                            }
                            .input-with-icon { position: relative; }
                            .input-with-icon :global(svg) {
                                position: absolute; left: 14px; top: 18px;
                                color: var(--text-muted); pointer-events: none;
                            }
                            .input-with-icon input { padding-left: 40px; }

                            .submit-btn {
                                grid-column: span 2;
                                width: 100%; padding: 16px; background: var(--primary);
                                color: white; border-radius: 18px; font-size: 15px;
                                font-weight: 800; transition: all 0.3s;
                                box-shadow: 0 10px 20px rgba(16, 185, 129, 0.2);
                                margin-top: 8px;
                            }
                            .submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 12px 25px rgba(16, 185, 129, 0.3); }
                            .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

                            .success-view {
                                display: flex; flex-direction: column; align-items: center;
                                justify-content: center; padding: 40px 0; text-align: center;
                            }
                            .success-icon-wrapper {
                                width: 100px; height: 100px; background: var(--primary-light);
                                border-radius: 50%; display: flex; align-items: center;
                                justify-content: center; margin-bottom: 20px;
                            }
                            .success-view h4 { margin: 0 0 8px; font-size: 22px; font-weight: 800; color: var(--text-main); }
                            .success-view p { color: var(--text-muted); font-size: 14px; }
                        `}</style>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default AddClinicModal;
