import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ChevronLeft, Clock } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const QuickEnrollModal = ({ isOpen, onClose, initialBranch = '', initialDoctor = '' }) => {
    const [step, setStep] = useState(1);
    const [data, setData] = useState({
        branch: initialBranch,
        doctor: initialDoctor,
        slot: '',
        name: '',
        mobile: ''
    });
    const [isSuccess, setIsSuccess] = useState(false);
    const { showToast } = useToast();

    // Sync data when initial props change
    useEffect(() => {
        setData(prev => ({
            ...prev,
            branch: initialBranch || prev.branch,
            doctor: initialDoctor || prev.doctor
        }));
    }, [initialBranch, initialDoctor]);

    const branches = ['Anna Nagar', 'Velachery'];
    const doctors = {
        'Anna Nagar': ['Dr. Ravi', 'Dr. Meena', 'Dr. Anita'],
        'Velachery': ['Dr. Suresh', 'Dr. Priya']
    };
    const slots = ['10:00 AM', '10:15 AM', '10:30 AM', '11:00 AM', '11:15 AM', '04:00 PM', '04:30 PM'];

    const handleBook = () => {
        if (data.name && data.mobile) {
            setIsSuccess(true);
            showToast(`Appointment booked for ${data.name}!`, 'success');
            setTimeout(() => {
                onClose();
                setIsSuccess(false);
                setStep(1);
                setData({ branch: '', doctor: '', slot: '', name: '', mobile: '' });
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
                        className="enroll-modal glass"
                    >
                        <div className="enroll-header">
                            <h3>Quick Patient Enroll</h3>
                            <button onClick={onClose} className="close-btn"><X size={20} /></button>
                        </div>

                        <div className="progress-bar">
                            <div className={`step ${step >= 1 ? 'active' : ''}`}>1</div>
                            <div className="line"></div>
                            <div className={`step ${step >= 2 ? 'active' : ''}`}>2</div>
                        </div>

                        <div className="step-content">
                            {isSuccess ? (
                                <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="success-view">
                                    <CheckCircle2 size={60} color="var(--primary)" />
                                    <h4>Booking Confirmed!</h4>
                                    <p>Patient: {data.name}</p>
                                </motion.div>
                            ) : step === 1 ? (
                                <div className="slot-selection">
                                    <p className="step-title">Select Availability</p>
                                    <div className="input-group">
                                        <label>Branch</label>
                                        <div className="pill-grid">
                                            {branches.map(b => (
                                                <button
                                                    key={b}
                                                    onClick={() => setData({ ...data, branch: b, doctor: '' })}
                                                    className={`pill ${data.branch === b ? 'active' : ''}`}
                                                >
                                                    {b}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {data.branch && (
                                        <div className="input-group">
                                            <label>Doctor</label>
                                            <div className="pill-grid">
                                                {doctors[data.branch] && doctors[data.branch].map(d => (
                                                    <button
                                                        key={d}
                                                        onClick={() => setData({ ...data, doctor: d })}
                                                        className={`pill ${data.doctor === d ? 'active' : ''}`}
                                                    >
                                                        {d}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {data.doctor && (
                                        <div className="input-group">
                                            <label>Available Today</label>
                                            <div className="time-grid">
                                                {slots.map(s => (
                                                    <button
                                                        key={s}
                                                        onClick={() => {
                                                            setData({ ...data, slot: s });
                                                            setStep(2);
                                                        }}
                                                        className={`time-chip ${data.slot === s ? 'active' : ''}`}
                                                    >
                                                        {s}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="patient-details">
                                    <button onClick={() => setStep(1)} className="back-link"><ChevronLeft size={16} /> Back to slots</button>
                                    <p className="step-title">Patient Details</p>
                                    <div className="selected-slot-badge">
                                        <Clock size={14} />
                                        <span>{data.slot} with {data.doctor}</span>
                                    </div>

                                    <div className="form-group">
                                        <label>Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="Enter patient name"
                                            value={data.name}
                                            onChange={(e) => setData({ ...data, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Mobile Number</label>
                                        <input
                                            type="tel"
                                            placeholder="+91 XXXXX XXXXX"
                                            value={data.mobile}
                                            onChange={(e) => setData({ ...data, mobile: e.target.value })}
                                        />
                                    </div>

                                    <button
                                        disabled={!data.name || !data.mobile}
                                        onClick={handleBook}
                                        className="submit-booking-btn"
                                    >
                                        Confirm Booking
                                    </button>
                                </div>
                            )}
                        </div>

                        <style jsx>{`
            .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.4); z-index: 20000; display: flex; align-items: center; justify-content: center; padding: 20px; backdrop-filter: blur(4px); }
            .enroll-modal { width: 100%; max-width: 450px; background: white; border-radius: 28px; padding: 24px; box-shadow: 0 20px 50px rgba(0,0,0,0.15); border: 1px solid rgba(255,255,255,0.7); }
            .enroll-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
            .close-btn { background: #f1f5f9; padding: 8px; border-radius: 50%; color: #64748b; }
            .progress-bar { display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 24px; }
            .step { width: 24px; height: 24px; border-radius: 50%; background: #e2e8f0; font-size: 11px; display: flex; align-items: center; justify-content: center; font-weight: 700; color: #64748b; }
            .step.active { background: var(--primary); color: white; }
            .line { width: 40px; height: 2px; background: #e2e8f0; }
            .input-group { margin-bottom: 20px; }
            .step-title { font-size: 14px; font-weight: 700; margin-bottom: 16px; color: var(--text-main); }
            .pill-grid { display: flex; flex-wrap: wrap; gap: 8px; }
            .pill { padding: 8px 16px; border-radius: 20px; background: #f1f5f9; color: #64748b; font-size: 13px; font-weight: 600; }
            .pill.active { background: var(--primary); color: white; }
            .time-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
            .time-chip { padding: 10px; border-radius: 12px; border: 1px solid #e2e8f0; background: white; font-size: 12px; font-weight: 700; color: var(--text-main); }
            .time-chip.active { border-color: var(--primary); background: var(--primary-light); color: var(--primary); }
            .selected-slot-badge { background: var(--primary-light); color: var(--primary); padding: 10px; border-radius: 12px; display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; margin-bottom: 24px; }
            .form-group label { display: block; font-size: 12px; font-weight: 700; color: var(--text-muted); margin-bottom: 8px; text-transform: uppercase; }
            .form-group input { width: 100%; padding: 12px; border-radius: 12px; border: 1px solid #e2e8f0; outline: none; margin-bottom: 16px; }
            .submit-booking-btn { width: 100%; padding: 14px; background: var(--primary); color: white; border-radius: 16px; font-size: 15px; font-weight: 700; }
            .back-link { display: flex; align-items: center; gap: 4px; font-size: 12px; color: var(--text-muted); border: none; background: none; padding: 0; margin-bottom: 12px; cursor: pointer; }
            .success-view { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px 0; text-align: center; }
            .success-view h4 { margin: 16px 0 8px; font-size: 20px; font-weight: 800; }
          `}</style>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default QuickEnrollModal;
