import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, UserPlus, Award, BookOpen, GraduationCap } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const AddDoctorModal = ({ isOpen, onClose }) => {
    const [data, setData] = useState({
        name: '',
        specialty: '',
        experience: '',
        bio: '',
        education: ''
    });
    const [isSuccess, setIsSuccess] = useState(false);
    const { showToast } = useToast();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (data.name && data.specialty) {
            setIsSuccess(true);
            showToast(`Dr. ${data.name} added successfully!`, 'success');
            setTimeout(() => {
                onClose();
                setIsSuccess(false);
                setData({ name: '', specialty: '', experience: '', bio: '', education: '' });
            }, 2500);
        }
    };

    const specialties = ['Cardiologist', 'Neurologist', 'Dermatologist', 'Pediatrician', 'Orthopedic', 'General Physician', 'Radiologist', 'Urologist', 'Oncologist'];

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
                        className="add-doctor-modal glass"
                    >
                        <div className="modal-header">
                            <div className="title-with-icon">
                                <UserPlus size={20} className="header-icon" />
                                <h3>Add New Specialist</h3>
                            </div>
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                <button
                                    type="button"
                                    onClick={() => setData({
                                        name: 'Dr. Emily Chen',
                                        specialty: 'Cardiologist',
                                        experience: '12',
                                        bio: 'Expert in interventional cardiology with over a decade of experience in top hospitals.',
                                        education: 'MD, PhD - Harvard Medical School'
                                    })}
                                    style={{
                                        fontSize: '11px',
                                        padding: '6px 10px',
                                        background: '#f1f5f9',
                                        border: 'none',
                                        borderRadius: '8px',
                                        cursor: 'pointer',
                                        color: '#64748b',
                                        fontWeight: '600'
                                    }}
                                >
                                    Demo Fill
                                </button>
                                <button onClick={onClose} className="close-btn"><X size={20} /></button>
                            </div>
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
                                    <h4>Specialist Added!</h4>
                                    <p>Dr. {data.name} has been successfully added to the directory.</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="add-doctor-form">
                                    <div className="form-grid">
                                        <div className="form-group full-width">
                                            <label>Full Name</label>
                                            <input
                                                type="text"
                                                placeholder="e.g. Robert Fox"
                                                value={data.name}
                                                onChange={(e) => setData({ ...data, name: e.target.value })}
                                                required
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label>Specialty</label>
                                            <select
                                                value={data.specialty}
                                                onChange={(e) => setData({ ...data, specialty: e.target.value })}
                                                required
                                            >
                                                <option value="">Select Specialty</option>
                                                {specialties.map(s => <option key={s} value={s}>{s}</option>)}
                                            </select>
                                        </div>

                                        <div className="form-group">
                                            <label>Experience (Years)</label>
                                            <input
                                                type="number"
                                                placeholder="e.g. 12"
                                                value={data.experience}
                                                onChange={(e) => setData({ ...data, experience: e.target.value })}
                                            />
                                        </div>

                                        <div className="form-group full-width">
                                            <label>Education</label>
                                            <div className="input-with-icon">
                                                <GraduationCap size={16} />
                                                <input
                                                    type="text"
                                                    placeholder="e.g. MD - Internal Medicine"
                                                    value={data.education}
                                                    onChange={(e) => setData({ ...data, education: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <div className="form-group full-width">
                                            <label>Short Bio</label>
                                            <textarea
                                                placeholder="About the specialist..."
                                                value={data.bio}
                                                onChange={(e) => setData({ ...data, bio: e.target.value })}
                                                rows="3"
                                            ></textarea>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={!data.name || !data.specialty}
                                        className="submit-btn"
                                    >
                                        Register Specialist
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
                            .add-doctor-modal { 
                                width: 100%; max-width: 450px; background: white; 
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
                            
                            .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; }
                            .form-group.full-width { grid-column: span 2; }
                            .form-group label { 
                                display: block; font-size: 11px; font-weight: 700; 
                                color: var(--text-muted); margin-bottom: 8px; 
                                text-transform: uppercase; letter-spacing: 0.5px;
                            }
                            .form-group input, .form-group select, .form-group textarea { 
                                width: 100%; padding: 14px; border-radius: 16px; 
                                border: 1px solid #e2e8f0; outline: none; 
                                font-size: 14px; background: #f8fafc;
                                transition: all 0.2s;
                            }
                            .form-group input:focus, .form-group select:focus, .form-group textarea:focus { 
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
                                width: 100%; padding: 16px; background: var(--primary); 
                                color: white; border-radius: 18px; font-size: 15px; 
                                font-weight: 800; transition: all 0.3s;
                                box-shadow: 0 10px 20px rgba(16, 185, 129, 0.2);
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

export default AddDoctorModal;
