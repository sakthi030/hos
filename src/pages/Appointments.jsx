import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar as CalendarIcon,
  Clock,
  Phone,
  CalendarRange,
  XSquare,
  ChevronDown,
  User as UserIcon,
  Filter,
  Users,
  Stethoscope,
  Banknote,
  CheckCircle2,
  X,
  CreditCard,
  Smartphone,
  Coins,
  ChevronLeft,
  ChevronRight,
  Plus,
  Droplet,
  Cake,
  UserCircle2,
  Info,
  TrendingUp,
  Activity,
  XCircle,
  Video,
  Search
} from 'lucide-react';
import CalendarStrip from '../components/CalendarStrip';
import { useAuth } from '../context/AuthContext';

// Patient Details Modal
const PatientDetailsModal = ({ isOpen, onClose, patientData }) => {
  if (!patientData) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-overlay"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25 }}
            className="patient-detail-card glass"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="detail-header">
              <div className="header-content">
                <div className="patient-avatar-large">{patientData.name[0]}</div>
                <div className="header-info">
                  <h2>{patientData.name}</h2>
                  <p className="appointment-time">
                    <Clock size={14} />
                    {patientData.time}
                  </p>
                </div>
              </div>
              <button onClick={onClose} className="close-btn-detail">
                <X size={20} />
              </button>
            </div>

            <div className="patient-info-grid">
              <div className="info-card">
                <div className="info-icon" style={{ background: '#e0f2fe' }}>
                  <UserCircle2 size={20} style={{ color: '#0284c7' }} />
                </div>
                <div className="info-content">
                  <span className="info-label">Gender</span>
                  <span className="info-value">{patientData.gender}</span>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon" style={{ background: '#fce7f3' }}>
                  <Cake size={20} style={{ color: '#db2777' }} />
                </div>
                <div className="info-content">
                  <span className="info-label">Age</span>
                  <span className="info-value">{patientData.age} years</span>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon" style={{ background: '#fee2e2' }}>
                  <Droplet size={20} style={{ color: '#dc2626' }} />
                </div>
                <div className="info-content">
                  <span className="info-label">Blood Group</span>
                  <span className="info-value">{patientData.bloodGroup}</span>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon" style={{ background: '#ddd6fe' }}>
                  <Stethoscope size={20} style={{ color: '#7c3aed' }} />
                </div>
                <div className="info-content">
                  <span className="info-label">Doctor</span>
                  <span className="info-value">{patientData.doctor}</span>
                </div>
              </div>
            </div>

            <div className="status-section">
              <span className="status-label">Appointment Status</span>
              <span className={`status-pill-large ${patientData.status.toLowerCase()}`}>
                {patientData.status}
              </span>
            </div>

            <div className="contact-section">
              <h4>Contact Actions</h4>
              <div className="contact-buttons">
                <button
                  onClick={() => window.location.href = `tel:${patientData.phone}`}
                  className="contact-btn call-btn"
                >
                  <Phone size={18} />
                  <span>Call Patient</span>
                </button>
                <button
                  onClick={() => window.location.href = `sms:${patientData.phone}`}
                  className="contact-btn message-btn"
                >
                  <Smartphone size={18} />
                  <span>Send Message</span>
                </button>
              </div>
            </div>
          </motion.div>

          <style jsx>{`
            .modal-overlay {
              position: fixed;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: rgba(0, 0, 0, 0.3);
              z-index: 2000;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 20px;
              backdrop-filter: blur(4px);
            }

            .patient-detail-card {
              width: 100%;
              max-width: 440px;
              background: white;
              border-radius: 24px;
              padding: 28px;
              box-shadow: 0 10px 40px rgba(0, 0, 0, 0.05);
              border: 1px solid var(--border-color);
            }

            .detail-header {
              display: flex;
              justify-content: space-between;
              align-items: flex-start;
              margin-bottom: 28px;
            }

            .header-content {
              display: flex;
              align-items: center;
              gap: 16px;
            }

            .patient-avatar-large {
              width: 64px;
              height: 64px;
              border-radius: 20px;
              background: var(--primary);
              color: white;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 28px;
              font-weight: 800;
              box-shadow: 0 8px 16px rgba(16, 185, 129, 0.1);
              border: 2px solid white;
            }

            .header-info h2 {
              margin: 0 0 4px 0;
              font-size: 22px;
              font-weight: 800;
              color: var(--text-main);
              letter-spacing: -0.5px;
            }

            .appointment-time {
              display: flex;
              align-items: center;
              gap: 6px;
              color: var(--text-muted);
              font-size: 14px;
              font-weight: 700;
              margin: 0;
            }

            .close-btn-detail {
              width: 40px;
              height: 40px;
              border-radius: 12px;
              background: #f1f5f9;
              display: flex;
              align-items: center;
              justify-content: center;
              color: #64748b;
              transition: all 0.2s;
              border: none;
              cursor: pointer;
            }

            .close-btn-detail:hover {
              background: #e2e8f0;
              color: var(--text-main);
            }

            .patient-info-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 12px;
              margin-bottom: 24px;
            }

            .info-card {
              background: #f8fafc;
              border: 1px solid #f1f5f9;
              border-radius: 16px;
              padding: 16px;
              display: flex;
              align-items: center;
              gap: 12px;
            }

            .info-icon {
              width: 44px;
              height: 44px;
              border-radius: 12px;
              display: flex;
              align-items: center;
              justify-content: center;
              flex-shrink: 0;
              background: white !important;
              border: 1px solid #f1f5f9;
            }

            .info-content {
              display: flex;
              flex-direction: column;
              gap: 2px;
            }

            .info-label {
              font-size: 11px;
              font-weight: 800;
              color: var(--text-muted);
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }

            .info-value {
              font-size: 15px;
              font-weight: 800;
              color: var(--text-main);
            }

            .status-section {
              display: flex;
              justify-content: space-between;
              align-items: center;
              padding: 16px;
              background: #f8fafc;
              border: 1px solid #f1f5f9;
              border-radius: 16px;
              margin-bottom: 24px;
            }

            .status-label {
              font-size: 12px;
              font-weight: 800;
              color: var(--text-muted);
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }

            .status-pill-large {
              font-size: 11px;
              font-weight: 800;
              padding: 6px 14px;
              border-radius: 10px;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }

            .status-pill-large.waiting {
              background: #fef9c3;
              color: #854d0e;
              border: 1px solid #fde047;
            }

            .status-pill-large.confirmed {
              background: #dcfce7;
              color: #166534;
              border: 1px solid #bbf7d0;
            }

            .status-pill-large.cancelled {
              background: #fee2e2;
              color: #991b1b;
              border: 1px solid #fecaca;
            }

            .status-pill-large.completed {
              background: #f1f5f9;
              color: #475569;
              border: 1px solid #e2e8f0;
            }

            .contact-section h4 {
              font-size: 14px;
              font-weight: 800;
              color: var(--text-main);
              margin: 0 0 12px 0;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }

            .contact-buttons {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 12px;
            }

            .contact-btn {
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 8px;
              padding: 16px;
              border-radius: 16px;
              font-size: 13px;
              font-weight: 800;
              transition: all 0.2s;
              border: none;
              cursor: pointer;
            }

            .call-btn {
              background: var(--primary);
              color: white;
              box-shadow: 0 4px 12px rgba(16, 185, 129, 0.15);
            }

            .call-btn:hover {
              transform: translateY(-2px);
              background: var(--primary-hover);
            }

            .message-btn {
              background: #3b82f6;
              color: white;
              box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
            }

            .message-btn:hover {
              transform: translateY(-2px);
              background: #2563eb;
            }

            @media (max-width: 400px) {
              .patient-info-grid {
                grid-template-columns: 1fr;
              }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};



// --- Analytics & Reporting Components ---







const ActionableApptRow = ({ patient, time, status, doctor, date, onCollect, onViewDetails }) => (
  <motion.div
    className="appt-row glass"
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onViewDetails}
    style={{ cursor: 'pointer' }}
  >
    <div className="appt-main">
      <div className="patient-thumb">{patient[0]}</div>
      <div className="patient-core">
        <div className="top">
          <h4>{patient}</h4>
          <span className={`status-pill ${status.toLowerCase()}`}>{status}</span>
        </div>
        <div className="bottom">
          <Clock size={12} />
          <span>{time}</span>
          <span className="dot"></span>
          <UserIcon size={12} />
          <span>{doctor}</span>
        </div>
      </div>
      <div className="view-indicator">
        <Info size={16} />
      </div>
    </div>
    <div className={`status-bar ${status.toLowerCase()}`}></div>
    <div className="appt-actions" onClick={(e) => e.stopPropagation()}>
      <div className="comm-btns">
        <button
          onClick={() => window.open(`https://meet.jit.si/HealthHub-${patient.replace(/\s+/g, '')}`, '_blank')}
          className="action-btn video-call"
          title="Start Teleconsultation"
        >
          <Video size={14} />
          <span>Video Call</span>
        </button>
        <button
          onClick={() => window.location.href = `tel:${patient.phone || '+918888888888'}`}
          className="action-btn call"
          title="Call Patient"
        >
          <Phone size={14} />
          <span>Call</span>
        </button>
        <button
          onClick={() => window.location.href = `sms:${patient.phone || '+918888888888'}`}
          className="action-btn message"
          title="Send Message"
        >
          <Smartphone size={14} />
          <span>Message</span>
        </button>
      </div>

    </div>
    <style jsx>{`
      .appt-row { 
        padding: 12px; 
        border-radius: 16px; 
        margin-bottom: 10px; 
        display: flex; 
        flex-direction: column; 
        gap: 12px; 
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        background: white;
        border: 1px solid var(--border-color);
        box-shadow: 0 2px 8px rgba(0,0,0,0.04);
        position: relative;
        overflow: hidden;
      }
      .appt-row:hover { border-color: var(--primary); transform: translateY(-2px); box-shadow: 0 10px 20px -3px rgba(0,0,0,0.08); }
      
      .appt-main { display: flex; align-items: center; gap: 14px; }
      .patient-thumb { 
        width: 36px; 
        height: 36px; 
        background: var(--primary-light); 
        color: var(--primary); 
        border-radius: 10px; 
        display: flex; 
        align-items: center; 
        justify-content: center; 
        font-weight: 800; 
        font-size: 15px;
        border: 1px solid #dcfce7;
      }
      .patient-core { flex: 1; }
      .patient-core .top { display: flex; align-items: center; gap: 10px; margin-bottom: 4px; }
      .patient-core h4 { font-size: 16px; font-weight: 800; margin: 0; color: var(--text-main); letter-spacing: -0.3px; }
      
      .status-pill { 
        font-size: 9px; 
        font-weight: 800; 
        padding: 3px 8px; 
        border-radius: 8px; 
        text-transform: uppercase; 
        letter-spacing: 0.5px;
      }
      .status-pill.waiting { background: #fef9c3; color: #854d0e; border: 1px solid #fde047; }
      .status-pill.confirmed { background: #dcfce7; color: #166534; border: 1px solid #bbf7d0; }
      .status-pill.cancelled { background: #fee2e2; color: #991b1b; border: 1px solid #fecaca; }
      .status-pill.completed { background: #f1f5f9; color: #475569; border: 1px solid #e2e8f0; }

      .patient-core .bottom { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--text-muted); font-weight: 600; }
      .dot { width: 3px; height: 3px; border-radius: 50%; background: #cbd5e1; }
      
      .view-indicator { 
        width: 36px; 
        height: 36px; 
        border-radius: 12px; 
        background: #f8fafc; 
        color: #94a3b8; 
        display: flex; 
        align-items: center; 
        justify-content: center;
        border: 1px solid #f1f5f9;
        transition: all 0.2s;
      }
      .appt-row:hover .view-indicator { background: var(--primary-light); color: var(--primary); border-color: #bbf7d0; }

      .appt-actions { display: flex; flex-direction: column; gap: 10px; padding-top: 14px; border-top: 1px solid #f1f5f9; }
      .comm-btns { display: flex; gap: 10px; width: 100%; }
      .action-btn { 
        flex: 1; 
        display: flex; 
        align-items: center; 
        justify-content: center; 
        gap: 8px; 
        padding: 10px; 
        border-radius: 12px; 
        font-size: 12px; 
        font-weight: 800; 
        transition: all 0.2s;
        border: none;
        cursor: pointer;
      }
      .action-btn.video-call { 
        background: #8b5cf6; 
        color: white; 
        box-shadow: 0 4px 10px rgba(139, 92, 246, 0.15); 
      }
      .action-btn.video-call:hover { transform: translateY(-2px); background: #7c3aed; }
      
      .action-btn.call { background: #f1f5f9; color: #475569; }
      .action-btn.call:hover { background: #e2e8f0; color: var(--text-main); }
      
      .action-btn.message { background: #f1f5f9; color: #475569; }
      .action-btn.message:hover { background: #e2e8f0; color: var(--text-main); }
      
      .action-btn.collect { 
        background: var(--primary); 
        color: white; 
        width: 100%;
        margin-top: 2px;
        box-shadow: 0 4px 10px rgba(16, 185, 129, 0.15);
      }
      .action-btn.collect:hover { transform: translateY(-2px); background: var(--primary-hover); }
      .action-btn:active { transform: scale(0.98); opacity: 0.9; }
      
      .status-bar { position: absolute; left: 0; top: 0; bottom: 0; width: 4px; }
      .status-bar.completed { background: #10b981; }
      .status-bar.confirmed { background: #3b82f6; }
      .status-bar.waiting { background: #f59e0b; }
      .status-bar.cancelled { background: #ef4444; }
    `}</style>
  </motion.div>
);

const PaymentModal = ({ isOpen, onClose, patientData, onComplete }) => {
  const { addPayment } = useAuth();
  const [payStatus, setPayStatus] = useState('Paid');
  const [payMode, setPayMode] = useState('Cash');
  const [isFinishing, setIsFinishing] = useState(false);

  const fees = {
    consultation: 500,
    services: 250,
    total: 750
  };

  const handleFinish = () => {
    setIsFinishing(true);
    addPayment(fees.total);
    setTimeout(() => {
      onComplete(patientData.patient);
      onClose();
      setIsFinishing(false);
    }, 1500);
  };

  if (!patientData) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay">
          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }} className="checkout-card glass">
            <div className="checkout-header">
              <h3>Close & Collect</h3>
              <button onClick={onClose} className="close-btn"><X size={20} /></button>
            </div>

            <div className="patient-summary">
              <div className="p-avatar">{patientData.patient[0]}</div>
              <div className="p-info">
                <h4>{patientData.patient}</h4>
                <p>Checked by {patientData.doctor}</p>
              </div>
            </div>

            <div className="bill-details">
              <div className="bill-row">
                <span>Consultation Fee</span>
                <strong>₹{fees.consultation}</strong>
              </div>
              <div className="bill-row">
                <span>Medical Services</span>
                <strong>₹{fees.services}</strong>
              </div>
              <div className="bill-row total">
                <span>Grand Total</span>
                <strong>₹{fees.total}</strong>
              </div>
            </div>

            <div className="payment-options">
              <label>Payment Status</label>
              <div className="status-toggle">
                <button onClick={() => setPayStatus('Paid')} className={`s-btn paid ${payStatus === 'Paid' ? 'active' : ''}`}>Paid</button>
                <button onClick={() => setPayStatus('Partial')} className={`s-btn partial ${payStatus === 'Partial' ? 'active' : ''}`}>Partial</button>
                <button onClick={() => setPayStatus('Pending')} className={`s-btn pending ${payStatus === 'Pending' ? 'active' : ''}`}>Pending</button>
              </div>

              <label>Payment Mode</label>
              <div className="mode-selection">
                <button onClick={() => setPayMode('Cash')} className={`m-btn ${payMode === 'Cash' ? 'active' : ''}`}><Coins size={16} /> Cash</button>
                <button onClick={() => setPayMode('UPI')} className={`m-btn ${payMode === 'UPI' ? 'active' : ''}`}><Smartphone size={16} /> UPI</button>
                <button onClick={() => setPayMode('Card')} className={`m-btn ${payMode === 'Card' ? 'active' : ''}`}><CreditCard size={16} /> Card</button>
              </div>
            </div>

            <button onClick={handleFinish} disabled={isFinishing} className="complete-btn">
              {isFinishing ? "Processing..." : `Complete Collection • ₹${fees.total}`}
            </button>
          </motion.div>

          <style jsx>{`
            .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.3); z-index: 2000; display: flex; align-items: center; justify-content: center; padding: 20px; backdrop-filter: blur(4px); }
            .checkout-card { width: 100%; max-width: 400px; background: white; border-radius: 24px; padding: 28px; box-shadow: 0 10px 40px rgba(0,0,0,0.05); border: 1px solid var(--border-color); }
            .checkout-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
            .checkout-header h3 { font-size: 18px; font-weight: 800; color: var(--text-main); margin: 0; text-transform: uppercase; letter-spacing: 0.5px; }
            .close-btn { background: #f1f5f9; padding: 10px; border-radius: 12px; color: #64748b; border: none; cursor: pointer; transition: all 0.2s; }
            .close-btn:hover { background: #e2e8f0; color: var(--text-main); }
            
            .patient-summary { display: flex; align-items: center; gap: 14px; margin-bottom: 24px; padding-bottom: 20px; border-bottom: 1px solid #f1f5f9; }
            .p-avatar { width: 44px; height: 44px; border-radius: 14px; background: var(--primary-light); color: var(--primary); display: flex; align-items: center; justify-content: center; font-weight: 800; border: 1px solid #dcfce7; }
            .p-info h4 { margin: 0 0 4px 0; font-size: 16px; font-weight: 800; color: var(--text-main); }
            .p-info p { margin: 0; font-size: 12px; font-weight: 600; color: var(--text-muted); }
            
            .bill-details { margin-bottom: 24px; background: #f8fafc; padding: 20px; border-radius: 20px; border: 1px solid #f1f5f9; }
            .bill-row { display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 14px; color: var(--text-muted); font-weight: 600; }
            .bill-row strong { color: var(--text-main); font-weight: 800; }
            .bill-row.total { margin-top: 14px; padding-top: 14px; border-top: 1px dashed #cbd5e1; color: var(--text-main); font-size: 16px; margin-bottom: 0; }
            .bill-row.total strong { color: var(--primary); font-size: 18px; }
            
            .payment-options label { font-size: 11px; font-weight: 800; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 12px; letter-spacing: 0.5px; }
            .status-toggle { display: flex; gap: 8px; margin-bottom: 24px; }
            .s-btn { flex: 1; padding: 12px; border-radius: 12px; font-size: 12px; font-weight: 800; background: #f1f5f9; color: #64748b; border: none; cursor: pointer; transition: all 0.2s; }
            .s-btn.paid.active { background: var(--primary); color: white; box-shadow: 0 4px 10px rgba(16, 185, 129, 0.2); }
            .s-btn.partial.active { background: #f59e0b; color: white; box-shadow: 0 4px 10px rgba(245, 158, 11, 0.2); }
            .s-btn.pending.active { background: #ef4444; color: white; box-shadow: 0 4px 10px rgba(239, 68, 68, 0.2); }
            
            .mode-selection { display: flex; gap: 10px; margin-bottom: 30px; }
            .m-btn { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 14px; border-radius: 16px; background: white; border: 1px solid #f1f5f9; font-size: 12px; font-weight: 800; color: #64748b; cursor: pointer; transition: all 0.2s; }
            .m-btn.active { border-color: var(--primary); color: var(--primary); background: var(--primary-light); box-shadow: 0 4px 12px rgba(16, 185, 129, 0.1); }
            .m-btn:hover:not(.active) { background: #f8fafc; border-color: #cbd5e1; }
            
            .complete-btn { width: 100%; padding: 18px; background: var(--primary); color: white; border-radius: 18px; font-size: 15px; font-weight: 800; border: none; cursor: pointer; transition: all 0.2s; box-shadow: 0 10px 20px rgba(16, 185, 129, 0.2); }
            .complete-btn:hover { background: var(--primary-hover); transform: translateY(-2px); box-shadow: 0 12px 24px rgba(16, 185, 129, 0.25); }
            .complete-btn:disabled { opacity: 0.7; cursor: not-allowed; transform: none; }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Appointments = () => {
  const [selectedDoctor, setSelectedDoctor] = useState('All');
  const [selectedBranch, setSelectedBranch] = useState('Anna Nagar');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [activePatient, setActivePatient] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Helper function to get dates
  const getDate = (daysOffset) => {
    const date = new Date();
    date.setDate(date.getDate() + daysOffset);
    return date;
  };

  const [appts, setAppts] = useState([
    // Anna Nagar Branch
    {
      patient: 'Ramesh Kumar',
      phone: '+91 98765 43210',
      time: '10:30 AM',
      status: 'Completed',
      doctor: 'Dr. Ravi',
      branch: 'Anna Nagar',
      date: new Date(),
      name: 'Ramesh Kumar',
      gender: 'Male',
      age: 45,
      bloodGroup: 'O+'
    },
    {
      patient: 'Anita Sharma',
      phone: '+91 98765 43211',
      time: '11:00 AM',
      status: 'Completed',
      doctor: 'Dr. Meena',
      branch: 'Anna Nagar',
      date: new Date(),
      name: 'Anita Sharma',
      gender: 'Female',
      age: 32,
      bloodGroup: 'A+'
    },
    {
      patient: 'Suresh Raina',
      phone: '+91 98765 43212',
      time: '11:15 AM',
      status: 'Waiting',
      doctor: 'Dr. Ravi',
      branch: 'Anna Nagar',
      date: new Date(),
      name: 'Suresh Raina',
      gender: 'Male',
      age: 28,
      bloodGroup: 'B+'
    },
    {
      patient: 'Lakshmi Iyer',
      phone: '+91 98765 43216',
      time: '01:30 PM',
      status: 'Confirmed',
      doctor: 'Dr. Anita',
      branch: 'Anna Nagar',
      date: new Date(),
      name: 'Lakshmi Iyer',
      gender: 'Female',
      age: 42,
      bloodGroup: 'B-'
    },
    {
      patient: 'Rahul Dravid',
      phone: '+91 98765 43215',
      time: '04:00 PM',
      status: 'Confirmed',
      doctor: 'Dr. Ravi',
      branch: 'Anna Nagar',
      date: new Date(),
      name: 'Rahul Dravid',
      gender: 'Male',
      age: 38,
      bloodGroup: 'A-'
    },

    // Velachery Branch
    {
      patient: 'Vikram Singh',
      phone: '+91 98765 43213',
      time: '10:00 AM',
      status: 'Confirmed',
      doctor: 'Dr. Suresh',
      branch: 'Velachery',
      date: new Date(),
      name: 'Vikram Singh',
      gender: 'Male',
      age: 55,
      bloodGroup: 'AB+'
    },
    {
      patient: 'Priya Mani',
      phone: '+91 98765 43214',
      time: '11:30 AM',
      status: 'Waiting',
      doctor: 'Dr. Priya',
      branch: 'Velachery',
      date: new Date(),
      name: 'Priya Mani',
      gender: 'Female',
      age: 29,
      bloodGroup: 'O-'
    },
    {
      patient: 'Arun Krishnan',
      phone: '+91 98765 43217',
      time: '02:00 PM',
      status: 'Confirmed',
      doctor: 'Dr. Suresh',
      branch: 'Velachery',
      date: new Date(),
      name: 'Arun Krishnan',
      gender: 'Male',
      age: 35,
      bloodGroup: 'O+'
    },
    {
      patient: 'Meera Nair',
      phone: '+91 98765 43218',
      time: '03:30 PM',
      status: 'Completed',
      doctor: 'Dr. Priya',
      branch: 'Velachery',
      date: new Date(),
      name: 'Meera Nair',
      gender: 'Female',
      age: 48,
      bloodGroup: 'A+'
    },

    // YESTERDAY - Anna Nagar
    {
      patient: 'Sanjay Dutt',
      phone: '+91 98765 43220',
      time: '09:00 AM',
      status: 'Completed',
      doctor: 'Dr. Ravi',
      branch: 'Anna Nagar',
      date: (() => { const d = new Date(); d.setDate(d.getDate() - 1); return d; })(),
      name: 'Sanjay Dutt',
      gender: 'Male',
      age: 52,
      bloodGroup: 'B+'
    },
    {
      patient: 'Kavita Menon',
      phone: '+91 98765 43221',
      time: '02:00 PM',
      status: 'Completed',
      doctor: 'Dr. Meena',
      branch: 'Anna Nagar',
      date: (() => { const d = new Date(); d.setDate(d.getDate() - 1); return d; })(),
      name: 'Kavita Menon',
      gender: 'Female',
      age: 38,
      bloodGroup: 'A-'
    },

    // YESTERDAY - Velachery
    {
      patient: 'Rajesh Kumar',
      phone: '+91 98765 43222',
      time: '10:30 AM',
      status: 'Completed',
      doctor: 'Dr. Suresh',
      branch: 'Velachery',
      date: (() => { const d = new Date(); d.setDate(d.getDate() - 1); return d; })(),
      name: 'Rajesh Kumar',
      gender: 'Male',
      age: 44,
      bloodGroup: 'O+'
    },

    // TOMORROW - Anna Nagar
    {
      patient: 'Karthik Subramanian',
      phone: '+91 98765 43223',
      time: '09:30 AM',
      status: 'Confirmed',
      doctor: 'Dr. Ravi',
      branch: 'Anna Nagar',
      date: (() => { const d = new Date(); d.setDate(d.getDate() + 1); return d; })(),
      name: 'Karthik Subramanian',
      gender: 'Male',
      age: 31,
      bloodGroup: 'O-'
    },
    {
      patient: 'Deepa Patel',
      phone: '+91 98765 43224',
      time: '11:30 AM',
      status: 'Confirmed',
      doctor: 'Dr. Meena',
      branch: 'Anna Nagar',
      date: (() => { const d = new Date(); d.setDate(d.getDate() + 1); return d; })(),
      name: 'Deepa Patel',
      gender: 'Female',
      age: 27,
      bloodGroup: 'AB-'
    },
    {
      patient: 'Arjun Reddy',
      phone: '+91 98765 43225',
      time: '03:00 PM',
      status: 'Confirmed',
      doctor: 'Dr. Anita',
      branch: 'Anna Nagar',
      date: (() => { const d = new Date(); d.setDate(d.getDate() + 1); return d; })(),
      name: 'Arjun Reddy',
      gender: 'Male',
      age: 41,
      bloodGroup: 'A+'
    },

    // TOMORROW - Velachery
    {
      patient: 'Neha Kapoor',
      phone: '+91 98765 43226',
      time: '10:15 AM',
      status: 'Confirmed',
      doctor: 'Dr. Suresh',
      branch: 'Velachery',
      date: (() => { const d = new Date(); d.setDate(d.getDate() + 1); return d; })(),
      name: 'Neha Kapoor',
      gender: 'Female',
      age: 34,
      bloodGroup: 'B+'
    },
    {
      patient: 'Mohan Das',
      phone: '+91 98765 43227',
      time: '02:30 PM',
      status: 'Confirmed',
      doctor: 'Dr. Priya',
      branch: 'Velachery',
      date: (() => { const d = new Date(); d.setDate(d.getDate() + 1); return d; })(),
      name: 'Mohan Das',
      gender: 'Male',
      age: 59,
      bloodGroup: 'O+'
    },

    // 2 DAYS AHEAD - Anna Nagar
    {
      patient: 'Shalini Menon',
      phone: '+91 98765 43228',
      time: '10:00 AM',
      status: 'Confirmed',
      doctor: 'Dr. Ravi',
      branch: 'Anna Nagar',
      date: (() => { const d = new Date(); d.setDate(d.getDate() + 2); return d; })(),
      name: 'Shalini Menon',
      gender: 'Female',
      age: 36,
      bloodGroup: 'AB+'
    },
    {
      patient: 'Ravi Shankar',
      phone: '+91 98765 43229',
      time: '01:00 PM',
      status: 'Confirmed',
      doctor: 'Dr. Meena',
      branch: 'Anna Nagar',
      date: (() => { const d = new Date(); d.setDate(d.getDate() + 2); return d; })(),
      name: 'Ravi Shankar',
      gender: 'Male',
      age: 50,
      bloodGroup: 'B-'
    },

    // 2 DAYS AHEAD - Velachery
    {
      patient: 'Pooja Hegde',
      phone: '+91 98765 43230',
      time: '11:00 AM',
      status: 'Confirmed',
      doctor: 'Dr. Suresh',
      branch: 'Velachery',
      date: (() => { const d = new Date(); d.setDate(d.getDate() + 2); return d; })(),
      name: 'Pooja Hegde',
      gender: 'Female',
      age: 29,
      bloodGroup: 'A-'
    },

    // 3 DAYS AHEAD - Anna Nagar
    {
      patient: 'Harish Kumar',
      phone: '+91 98765 43231',
      time: '09:00 AM',
      status: 'Confirmed',
      doctor: 'Dr. Anita',
      branch: 'Anna Nagar',
      date: (() => { const d = new Date(); d.setDate(d.getDate() + 3); return d; })(),
      name: 'Harish Kumar',
      gender: 'Male',
      age: 47,
      bloodGroup: 'O+'
    },

    // 3 DAYS AHEAD - Velachery
    {
      patient: 'Divya Nair',
      phone: '+91 98765 43232',
      time: '03:00 PM',
      status: 'Confirmed',
      doctor: 'Dr. Priya',
      branch: 'Velachery',
      date: (() => { const d = new Date(); d.setDate(d.getDate() + 3); return d; })(),
      name: 'Divya Nair',
      gender: 'Female',
      age: 33,
      bloodGroup: 'AB+'
    },
  ]);

  const doctors = ['Dr. Ravi', 'Dr. Meena', 'Dr. Anita', 'Dr. Suresh', 'Dr. Priya'];
  const branches = ['Anna Nagar', 'Velachery'];

  const handleComplete = (patientName) => {
    setAppts(prev => prev.map(a => a.patient === patientName ? { ...a, status: 'Completed' } : a));
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  const isSameDay = (date1, date2) => {
    return date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear();
  };

  const filteredAppts = appts.filter(a => {
    const matchesBranch = selectedBranch === 'All' || a.branch === selectedBranch;
    const matchesDoctor = selectedDoctor === 'All' || a.doctor === selectedDoctor;
    const matchesDate = isSameDay(a.date, selectedDate);

    return matchesBranch && matchesDoctor && matchesDate;
  });

  const formatSelectedDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return selectedDate.toLocaleDateString('en-US', options);
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1>Appointments</h1>
      </header>

      <div className="filter-container">


        <div className="filter-row">
          <div className="branch-tabs">
            {branches.map(branch => (
              <button
                key={branch}
                onClick={() => setSelectedBranch(branch)}
                className={`branch-tab ${selectedBranch === branch ? 'active' : ''}`}
              >
                {branch}
              </button>
            ))}
          </div>
        </div>


      </div>

      <CalendarStrip
        selectedDate={selectedDate}
        onChange={handleDateSelect}
        onOpenPicker={() => { }}
      />

      <div className="date-display glass">
        <CalendarIcon size={16} />
        <span>{formatSelectedDate()}</span>
      </div>

      <div className="appointments-list">
        <div className="section-title">
          <h3>Scheduled Appointments</h3>
          <span className="count-badge">{filteredAppts.length} Entries</span>
        </div>

        {filteredAppts.length === 0 ? (
          <div className="empty-state glass">
            <CalendarIcon size={48} strokeWidth={1.5} />
            <h4>No Appointments</h4>
            <p>No appointments found for the selected criteria.</p>
          </div>
        ) : (
          filteredAppts.map((appt) => (
            <ActionableApptRow
              key={appt.patient + appt.time}
              {...appt}
              onCollect={() => {
                setActivePatient(appt);
                setIsCheckoutOpen(true);
              }}
              onViewDetails={() => {
                setActivePatient(appt);
                setIsDetailsOpen(true);
              }}
            />
          ))
        )}
      </div>

      <PatientDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        patientData={activePatient}
      />

      <PaymentModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        patientData={activePatient}
        onComplete={handleComplete}
      />

      <style jsx>{`
        .page { padding-bottom: 80px; }
        .page-header { width: 100%; display: flex; flex-direction: column; margin-bottom: 16px; }
        .page-header h1 { font-size: 24px; font-weight: 800; color: var(--text-main); margin: 0; letter-spacing: -0.5px; }
        
        .filter-container { width: 100%; max-width: 500px; display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
        
        .search-bar { 
          display: flex; 
          align-items: center; 
          gap: 12px; 
          padding: 14px 18px; 
          border-radius: 18px; 
          background: white; 
          border: 1px solid var(--border-color); 
          transition: all 0.2s;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.02);
        }
        .search-bar:focus-within { border-color: var(--primary); box-shadow: 0 8px 16px rgba(16, 185, 129, 0.1); transform: translateY(-1px); }
        .search-icon { color: #94a3b8; }
        .search-bar input { 
          border: none; 
          outline: none; 
          font-size: 14px; 
          font-weight: 600; 
          color: var(--text-main); 
          width: 100%; 
          background: transparent;
        }
        .search-bar input::placeholder { color: #cbd5e1; }

        .filter-row { display: flex; width: 100%; }
        
        .branch-tabs {
          display: flex;
          background: #f1f5f9;
          padding: 4px;
          border-radius: 16px;
          width: 100%;
          gap: 4px;
        }

        .branch-tab {
          flex: 1;
          padding: 8px;
          border-radius: 12px;
          border: none;
          background: transparent;
          font-size: 13px;
          font-weight: 700;
          color: #64748b;
          cursor: pointer;
          transition: all 0.2s;
        }

        .branch-tab.active {
          background: white;
          color: var(--primary);
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }

        .branch-tab:hover:not(.active) {
          color: var(--text-main);
        }
        
        .date-display { 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          gap: 10px; 
          padding: 12px 20px; 
          border-radius: 16px; 
          margin-bottom: 16px; 
          width: 100%; 
          max-width: 500px; 
          font-size: 15px; 
          font-weight: 700; 
          color: var(--text-main); 
          background: white;
          border: 1px solid var(--border-color);
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.02);
        }

        .appointments-list { width: 100%; max-width: 500px; display: flex; flex-direction: column; }
        .section-title { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 20px; width: 100%; padding: 0 4px; }
        .section-title h3 { font-size: 18px; font-weight: 800; color: var(--text-main); margin: 0; letter-spacing: -0.5px; }
        .count-badge { font-size: 11px; font-weight: 800; background: #f1f5f9; color: #64748b; padding: 4px 10px; border-radius: 8px; text-transform: uppercase; letter-spacing: 0.5px; }
        
        .empty-state { 
          padding: 60px 24px; 
          border-radius: 24px; 
          display: flex; 
          flex-direction: column; 
          align-items: center; 
          gap: 16px; 
          color: var(--text-muted); 
          background: white;
          border: 1px dashed #cbd5e1;
          text-align: center;
        }
        .empty-state h4 { margin: 0; font-size: 18px; color: var(--text-main); font-weight: 800; }
        .empty-state p { margin: 0; font-size: 14px; font-weight: 600; line-height: 1.5; }
        .empty-state :global(svg) { color: #e2e8f0; }
      `}</style>
    </div>
  );
};

export default Appointments;
