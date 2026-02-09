import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  Users,
  Bed,
  Flame,
  Settings,
  ChevronRight,
  ArrowLeft,
  UserPlus,
  Stethoscope,
  Calendar,
  Clock,
  Plus,
  X,
  CheckCircle2,
  ChevronLeft,
  UserCircle,
  MapPin,
  Hospital,
  Mail,
  Phone,
  Trophy,
  Star,
  Briefcase,
  Banknote,
  Wallet
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import QuickEnrollModal from '../components/QuickEnrollModal';
import AddDoctorModal from '../components/AddDoctorModal';
import AddEmployeeModal from '../components/AddEmployeeModal';
import AddClinicModal from '../components/AddClinicModal';
import CalendarStrip from '../components/CalendarStrip';
import './Dashboard.css';

const StatCard = ({ icon: Icon, label, value, color, onClick, trend }) => (
  <motion.div
    whileHover={onClick ? { y: -5, scale: 1.02 } : { y: -5 }}
    whileTap={onClick ? { scale: 0.98 } : {}}
    onClick={onClick}
    className="stat-card glass"
    style={{ cursor: onClick ? 'pointer' : 'default' }}
  >
    <div className="stat-card-main">
      <div className="icon-container" style={{ backgroundColor: `${color}15`, color: color }}>
        <Icon size={18} />
      </div>
      {trend && (
        <div className="trend-badge" style={{ backgroundColor: '#dcfce7', color: '#166534' }}>
          +{trend}%
        </div>
      )}
    </div>
    <div className="stat-info-vertical">
      <span className="stat-label-large">{label}</span>
      <span className="stat-value-large">{value}</span>
    </div>
  </motion.div>
);

const StatDetailModal = ({ isOpen, onClose, title, data, color, onItemClick }) => (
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
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="detail-modal glass"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-header">
            <h3 style={{ color: color }}>{title}</h3>
            <button onClick={onClose} className="close-btn"><X size={20} /></button>
          </div>
          <div className="detail-list">
            {data.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileTap={onItemClick ? { scale: 0.98 } : {}}
                onClick={() => onItemClick && onItemClick(item)}
                className={`detail-item ${onItemClick ? 'clickable' : ''}`}
              >
                <div className="detail-icon" style={{ backgroundColor: `${color}15`, color: color }}>
                  {item.icon}
                </div>
                <div className="detail-info">
                  <span className="detail-label">{item.label}</span>
                  <span className="detail-value">{item.value}</span>
                </div>
                {item.trend && (
                  <span className={`detail-trend ${item.trend > 0 ? 'up' : 'down'}`}>
                    {item.trend > 0 ? '+' : ''}{item.trend}%
                  </span>
                )}
                {onItemClick && <ChevronRight size={16} className="chevron-icon" />}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

const DatePickerModal = ({ isOpen, onClose, selectedDate, onSelect }) => {
  const [dateValue, setDateValue] = useState(selectedDate.toISOString().split('T')[0]);

  const handleSubmit = () => {
    onSelect(new Date(dateValue));
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-overlay date-picker-overlay"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="date-modal glass"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3><Calendar size={20} /> Select Date</h3>
              <button onClick={onClose} className="close-btn"><X size={20} /></button>
            </div>
            <div className="modal-body">
              <input
                type="date"
                value={dateValue}
                onChange={(e) => setDateValue(e.target.value)}
                className="date-input"
              />
              <button onClick={handleSubmit} className="set-date-btn">Set Date</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const SubStatDetailModal = ({ isOpen, onClose, title, data, color }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="modal-overlay sub-modal"
      >
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          className="sub-detail-modal glass"
        >
          <div className="modal-header">
            <div className="header-with-back">
              <button onClick={onClose} className="back-btn-small"><ArrowLeft size={18} /></button>
              <h3 style={{ color: color }}>{title}</h3>
            </div>
            <button onClick={onClose} className="close-btn"><X size={20} /></button>
          </div>
          <div className="sub-detail-list">
            {data.map((item, index) => (
              <div key={index} className="sub-item">
                <div className="sub-info">
                  <p className="sub-label">{item.label}</p>
                  <div className="progress-container">
                    <div className="progress-bar" style={{ width: `${item.percentage}%`, backgroundColor: color }}></div>
                  </div>
                </div>
                <span className="sub-value">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

// Branch Card Component
const BranchCard = ({ name, appointments, slots, doctors, onStatClick }) => (
  <motion.div
    whileHover={{ y: -3, scale: 1.01 }}
    whileTap={{ scale: 0.98 }}
    className="branch-card"
  >
    <div className="branch-header-row">
      <div className="branch-title-row">
        <h4>{name}</h4>
        <div className="branch-badge">Active Branch</div>
      </div>
      <button
        className="location-btn"
        onClick={(e) => {
          e.stopPropagation();
          onStatClick && onStatClick('Map', name);
        }}
      >
        <MapPin size={14} />
      </button>
    </div>
    <div className="branch-stats">
      <motion.div
        whileHover={{ backgroundColor: '#f1f5f9' }}
        className="branch-stat interactive"
        onClick={(e) => {
          e.stopPropagation();
          onStatClick && onStatClick('Appointments', name);
        }}
      >
        <span className="stat-label">Appointments</span>
        <span className="stat-number">{appointments}</span>
      </motion.div>
      <motion.div
        whileHover={{ backgroundColor: '#f1f5f9' }}
        className="branch-stat interactive"
        onClick={(e) => {
          e.stopPropagation();
          onStatClick && onStatClick('Open Slots', name);
        }}
      >
        <span className="stat-label">Open Slots</span>
        <span className="stat-number opened-slots">{slots}</span>
      </motion.div>
      <motion.div
        whileHover={{ backgroundColor: '#f1f5f9' }}
        className="branch-stat interactive"
        onClick={(e) => {
          e.stopPropagation();
          onStatClick && onStatClick('Doctors', name);
        }}
      >
        <span className="stat-label">Doctors</span>
        <span className="stat-number">{doctors}</span>
      </motion.div>
    </div>
    <div className="branch-footer" onClick={() => onStatClick && onStatClick('Details', name)}>
      <span className="view-details">View Details</span>
      <ChevronRight className="branch-arrow" size={16} />
    </div>
  </motion.div>
);

// Branch Location Detail Modal
const BranchLocationDetailModal = ({ isOpen, onClose, branchName }) => {
  const branchLocations = {
    'Anna Nagar': {
      address: '#23, 2nd Main Road, Anna Nagar West, Chennai - 600040',
      phone: '+91 44 2626 1234',
      email: 'annanagar@healthhub.com',
      timings: 'Mon - Sat: 8:00 AM - 10:00 PM\nSun: 9:00 AM - 6:00 PM',
      facilities: ['24/7 Emergency', 'Pharmacy', 'Diagnostic Lab', 'ICU', 'Operation Theatre', 'Parking Available'],
      doctors: 15,
      beds: 50,
      established: '2018'
    },
    'Velachery': {
      address: '#45, Velachery Main Road, Velachery, Chennai - 600042',
      phone: '+91 44 4242 5678',
      email: 'velachery@healthhub.com',
      timings: 'Mon - Sat: 8:00 AM - 9:00 PM\nSun: 9:00 AM - 5:00 PM',
      facilities: ['24/7 Emergency', 'Pharmacy', 'Diagnostic Lab', 'ICU', 'Parking Available'],
      doctors: 12,
      beds: 35,
      established: '2020'
    }
  };

  const location = branchLocations[branchName];

  return (
    <AnimatePresence>
      {isOpen && location && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-overlay"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="location-modal glass"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header compact">
              <h3><MapPin size={18} /> {branchName}</h3>
              <button onClick={onClose} className="close-btn"><X size={18} /></button>
            </div>

            <div className="location-content-compact">
              {/* Quick Info Grid */}
              <div className="quick-info-grid">
                <div className="mini-stat">
                  <Hospital size={14} />
                  <span>{location.doctors} Doctors</span>
                </div>
                <div className="mini-stat">
                  <Bed size={14} />
                  <span>{location.beds} Beds</span>
                </div>
                <div className="mini-stat">
                  <Calendar size={14} />
                  <span>Est. {location.established}</span>
                </div>
              </div>

              {/* Details Grid */}
              <div className="details-stack">
                <div className="detail-row">
                  <div className="row-label"><Mail size={14} /> Address</div>
                  <p>{location.address}</p>
                  <button className="mini-action-btn">Open Map</button>
                </div>

                <div className="detail-row">
                  <div className="row-label"><Phone size={14} /> Contact</div>
                  <div className="contact-links">
                    <a href={`tel:${location.phone}`}>{location.phone}</a>
                    <span className="divider">|</span>
                    <a href={`mailto:${location.email}`}>{location.email}</a>
                  </div>
                </div>

                <div className="detail-row">
                  <div className="row-label"><Clock size={14} /> Timings</div>
                  <p className="timings-text">{location.timings}</p>
                </div>

                <div className="detail-row">
                  <div className="row-label"><Activity size={14} /> Facilities</div>
                  <div className="facilities-tags-compact">
                    {location.facilities.map((facility, i) => (
                      <span key={i} className="mini-tag">{facility}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};


const AppointmentItem = ({ name, time, type, status, onClick }) => (
  <motion.div
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className="appt-item glass clickable"
  >
    <div className={`status-bar ${status.toLowerCase()}`}></div>
    <div className="appt-main-content">
      <div className="appt-details">
        <div className="appt-header-row">
          <h4>{name}</h4>
          <span className={`status-pill-mini ${status.toLowerCase()}`}>{status}</span>
        </div>
        <div className="appt-meta-row">
          <div className="meta-item">
            <Clock size={10} />
            <span>{time}</span>
          </div>
          <div className="meta-item">
            <Activity size={10} />
            <span>{type}</span>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const AppointmentDetailModal = ({ isOpen, onClose, appt }) => {
  if (!appt) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay" onClick={onClose}>
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="detail-modal glass appt-detail-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>Appointment Details</h3>
              <button onClick={onClose} className="close-btn"><X size={20} /></button>
            </div>

            <div className="appt-detail-content">
              <div className="patient-header">
                <div className="patient-avatar">{appt.name.split(' ').map(n => n[0]).join('')}</div>
                <div className="patient-main-info">
                  <h4>{appt.name}</h4>
                  <p>{appt.age || '32'} years • {appt.gender || 'Male'}</p>
                </div>
                <div className={`status-badge ${appt.status.toLowerCase()}`}>{appt.status}</div>
              </div>

              <div className="detail-grid">
                <div className="detail-card-mini">
                  <Clock size={16} />
                  <div>
                    <span>Time</span>
                    <p>{appt.time}</p>
                  </div>
                </div>
                <div className="detail-card-mini">
                  <Activity size={16} />
                  <div>
                    <span>Reason</span>
                    <p>{appt.type}</p>
                  </div>
                </div>
              </div>

              <div className="vitals-section">
                <h5>Last Recorded Vitals</h5>
                <div className="vitals-grid">
                  <div className="vital-item">
                    <span className="vital-label">BP</span>
                    <span className="vital-value">{appt.vitals?.bp || '120/80'}</span>
                  </div>
                  <div className="vital-item">
                    <span className="vital-label">Sugar</span>
                    <span className="vital-value">{appt.vitals?.sugar || '95'} mg/dL</span>
                  </div>
                  <div className="vital-item">
                    <span className="vital-label">Temp</span>
                    <span className="vital-value">{appt.vitals?.temp || '98.6'}°F</span>
                  </div>
                </div>
              </div>

              <div className="history-preview">
                <h5>Medical History</h5>
                <p>{appt.history || 'No significant past medical history reported. Regular health checkups maintained.'}</p>
              </div>

              <div className="modal-actions">
                <button className="action-btn secondary">View Records</button>
                <button className="action-btn primary">Start Consultation</button>
              </div>
            </div>

            <style jsx>{`
              .appt-detail-modal { height: auto; max-height: 90vh; overflow-y: auto; padding-bottom: 24px; }
              .appt-detail-content { display: flex; flex-direction: column; gap: 20px; }
              .patient-header { display: flex; align-items: center; gap: 16px; padding: 16px; background: #f8fafc; border-radius: 20px; border: 1px solid var(--border-color); }
              .patient-avatar { width: 50px; height: 50px; border-radius: 15px; background: var(--primary); color: white; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 18px; }
              .patient-main-info { flex: 1; }
              .patient-main-info h4 { margin: 0; font-size: 18px; color: var(--text-main); }
              .patient-main-info p { margin: 2px 0 0; font-size: 13px; color: var(--text-muted); font-weight: 600; }
              .status-badge { padding: 4px 10px; border-radius: 8px; font-size: 10px; font-weight: 800; text-transform: uppercase; }
              .status-badge.confirmed { background: #dcfce7; color: #166534; }
              .status-badge.pending { background: #fef9c3; color: #854d0e; }
              
              .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
              .detail-card-mini { display: flex; align-items: center; gap: 12px; padding: 12px; background: white; border: 1px solid var(--border-color); border-radius: 16px; }
              .detail-card-mini :global(svg) { color: var(--primary); }
              .detail-card-mini span { font-size: 11px; color: var(--text-muted); font-weight: 600; display: block; }
              .detail-card-mini p { margin: 2px 0 0; font-size: 14px; font-weight: 700; color: var(--text-main); }
              
              .vitals-section h5, .history-preview h5 { margin: 0 0 12px 0; font-size: 14px; font-weight: 800; color: var(--text-main); }
              .vitals-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
              @media (min-width: 400px) { .vitals-grid { grid-template-columns: repeat(3, 1fr); } }
              .vital-item { background: #f1f5f9; padding: 10px; border-radius: 12px; text-align: center; }
              .vital-label { font-size: 10px; color: var(--text-muted); font-weight: 700; display: block; margin-bottom: 2px; }
              .vital-value { font-size: 14px; font-weight: 800; color: var(--primary); }
              
              .history-preview p { font-size: 13px; color: #475569; line-height: 1.6; margin: 0; background: #fffbeb; border: 1px solid #fef3c7; padding: 12px; border-radius: 12px; font-weight: 500; }
              
              .modal-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 10px; }
              .action-btn { padding: 14px; border-radius: 14px; font-weight: 800; font-size: 14px; border: none; cursor: pointer; transition: all 0.2s; }
              .action-btn.primary { background: var(--primary); color: white; }
              .action-btn.secondary { background: #f1f5f9; color: #475569; }
              .action-btn:hover { transform: translateY(-2px); filter: brightness(0.95); }
            `}</style>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};



const DoctorBreakdownCard = ({ name, booked, slots, next, onQuickAdd, onStatClick }) => (
  <div className="doctor-status-card">
    <div className="dr-info-main">
      <p className="dr-name">{name}</p>
      <div className="dr-next-visit">
        <Clock size={12} />
        <span>Next: {next}</span>
      </div>
    </div>

    <div className="dr-modules-row" style={{ display: 'flex', gap: '6px', width: '100%' }}>
      <motion.div
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="stat-module"
        onClick={() => onStatClick('Booked', name)}
      >
        <span className="stat-module-label">Booked</span>
        <span className="stat-module-value" style={{ color: '#ef4444' }}>{booked}</span>
      </motion.div>

      <motion.div
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="stat-module"
        onClick={() => onStatClick('Open', name)}
      >
        <span className="stat-module-label">Open</span>
        <span className="stat-module-value" style={{ color: '#10b981' }}>{slots}</span>
      </motion.div>

      <motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => onQuickAdd(name)}
        className="action-module"
        title="Quick Book"
        style={{
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          color: '#64748b'
        }}
      >
        <Plus size={18} />
      </motion.button>
    </div>
  </div>
);





const Dashboard = () => {
  const navigate = useNavigate();
  const { user, loginAsDoctor, loginAsStaff } = useAuth();
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [activeBranch, setActiveBranch] = useState('All');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [isAddDoctorModalOpen, setIsAddDoctorModalOpen] = useState(false);
  const [isAddEmployeeModalOpen, setIsAddEmployeeModalOpen] = useState(false);
  const [isAddClinicModalOpen, setIsAddClinicModalOpen] = useState(false);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [selectedAppt, setSelectedAppt] = useState(null);
  const [isApptModalOpen, setIsApptModalOpen] = useState(false);
  const [isDrMode, setIsDrMode] = useState(false);
  const [drModeBranch, setDrModeBranch] = useState('Anna Nagar');

  // Location Modal State
  const [locationModalOpen, setLocationModalOpen] = useState(false);

  const [selectedLocationBranch, setSelectedLocationBranch] = useState(null);
  const [isFabOpen, setIsFabOpen] = useState(false);

  const [enrollInitialData, setEnrollInitialData] = useState({ branch: '', doctor: '' });
  const [statModal, setStatModal] = useState({ isOpen: false, title: '', data: [], color: '' });
  const [branches, setBranches] = useState([
    {
      name: 'Anna Nagar',
      appointments: 18,
      slots: 6,
      doctors: 15,
      activeStaff: 78,
      totalPatients: 1520,
      dailyColl: 12500,
      monthlyColl: 45280,
      dailyTrend: 8.5,
      monthlyTrend: 12.4
    },
    {
      name: 'Velachery',
      appointments: 10,
      slots: 12,
      doctors: 12,
      activeStaff: 46,
      totalPatients: 930,
      dailyColl: 8200,
      monthlyColl: 32450,
      dailyTrend: 5.2,
      monthlyTrend: 10.8
    },
  ]);

  // Branch-specific active staff
  const branchActiveStaff = {
    'Anna Nagar': [
      { label: 'Emergency Cases', value: '3', icon: <Flame size={16} />, trend: 15 },
      { label: 'ICU Admissions', value: '7', icon: <Bed size={16} />, trend: -3 },
      { label: 'OPD Consultations', value: '38', icon: <UserPlus size={16} />, trend: 12 },
      { label: 'Ward Occupancy', value: '28', icon: <Activity size={16} />, trend: 5 },
    ],
    'Velachery': [
      { label: 'Emergency Cases', value: '2', icon: <Flame size={16} />, trend: 8 },
      { label: 'ICU Admissions', value: '5', icon: <Bed size={16} />, trend: -8 },
      { label: 'OPD Consultations', value: '24', icon: <UserPlus size={16} />, trend: 4 },
      { label: 'Ward Occupancy', value: '17', icon: <Activity size={16} />, trend: -2 },
    ]
  };

  // Branch-specific patient demographics
  const branchPatientData = {
    'Anna Nagar': [
      { label: 'Registered Patients', value: '1,520', icon: <Users size={16} /> },
      { label: 'Male Patients', value: '680', icon: <UserCircle size={16} /> },
      { label: 'Female Patients', value: '840', icon: <UserCircle size={16} /> },
      { label: 'New This Month', value: '+52', icon: <Activity size={16} />, trend: 18 },
    ],
    'Velachery': [
      { label: 'Registered Patients', value: '930', icon: <Users size={16} /> },
      { label: 'Male Patients', value: '440', icon: <UserCircle size={16} /> },
      { label: 'Female Patients', value: '490', icon: <UserCircle size={16} /> },
      { label: 'New This Month', value: '+33', icon: <Activity size={16} />, trend: 12 },
    ]
  };

  const [subStatModal, setSubStatModal] = useState({ isOpen: false, title: '', data: [], color: '' });

  const subStatsData = {
    'Emergency Cases': [
      { label: 'Cardiac Arrest', value: '2', percentage: 40 },
      { label: 'Road Trauma', value: '1', percentage: 20 },
      { label: 'Severe Allergic', value: '1', percentage: 20 },
      { label: 'Respiratory Distress', value: '1', percentage: 20 },
    ],
    'ICU Admissions': [
      { label: 'Medical ICU', value: '8', percentage: 66 },
      { label: 'Surgical ICU', percentage: 25, value: '3' },
      { label: 'Neonatal ICU', value: '1', percentage: 9 },
    ],
    'OPD Consultations': [
      { label: 'General Medicine', value: '24', percentage: 38 },
      { label: 'Pediatrics', value: '18', percentage: 29 },
      { label: 'Orthopedics', value: '12', percentage: 19 },
      { label: 'Cardiology', value: '8', percentage: 14 },
    ],
    'Registered Patients': [
      { label: 'Local Residents', value: '1,840', percentage: 75 },
      { label: 'Outstation', value: '410', percentage: 17 },
      { label: 'International', value: '200', percentage: 8 },
    ],
    'Male Patients': [
      { label: 'Adult (18-60)', value: '780', percentage: 70 },
      { label: 'Senior (60+)', value: '240', percentage: 21 },
      { label: 'Pediatric (0-18)', value: '100', percentage: 9 },
    ],
    'Female Patients': [
      { label: 'Adult (18-60)', value: '890', percentage: 67 },
      { label: 'Senior (60+)', value: '310', percentage: 23 },
      { label: 'Pediatric (0-18)', value: '130', percentage: 10 },
    ],
    'Ward Occupancy': [
      { label: 'General Ward', value: '25', percentage: 55 },
      { label: 'Semi-Private', value: '12', percentage: 27 },
      { label: 'Private Room', value: '6', percentage: 13 },
      { label: 'Isolation Ward', value: '2', percentage: 5 },
    ]
  };

  const handleStatItemClick = (item) => {
    const details = subStatsData[item.label];
    if (details) {
      setSubStatModal({
        isOpen: true,
        title: `${item.label} Details`,
        data: details,
        color: statModal.color
      });
    }
  };

  const activeStaffData = activeBranch === 'All'
    ? [
      { label: 'Emergency Cases', value: branches.reduce((acc, b) => acc + (branchActiveStaff[b.name]?.find(s => s.label === 'Emergency Cases')?.value || 0), 0).toString(), icon: <Flame size={16} />, trend: 12 },
      { label: 'ICU Admissions', value: branches.reduce((acc, b) => acc + (branchActiveStaff[b.name]?.find(s => s.label === 'ICU Admissions')?.value || 0), 0).toString(), icon: <Bed size={16} />, trend: -5 },
      { label: 'OPD Consultations', value: branches.reduce((acc, b) => acc + (branchActiveStaff[b.name]?.find(s => s.label === 'OPD Consultations')?.value || 0), 0).toString(), icon: <UserPlus size={16} />, trend: 8 },
      { label: 'Ward Occupancy', value: branches.reduce((acc, b) => acc + (branchActiveStaff[b.name]?.find(s => s.label === 'Ward Occupancy')?.value || 0), 0).toString(), icon: <Activity size={16} />, trend: 2 },
    ]
    : branchActiveStaff[activeBranch] || [];

  const totalPatientsData = activeBranch === 'All'
    ? [
      { label: 'Registered Patients', value: branches.reduce((acc, b) => acc + b.totalPatients, 0).toLocaleString(), icon: <Users size={16} /> },
      { label: 'Male Patients', value: branches.reduce((acc, b) => acc + (branchPatientData[b.name]?.find(p => p.label === 'Male Patients')?.value || 0), 0).toLocaleString(), icon: <UserCircle size={16} /> },
      { label: 'Female Patients', value: branches.reduce((acc, b) => acc + (branchPatientData[b.name]?.find(p => p.label === 'Female Patients')?.value || 0), 0).toLocaleString(), icon: <UserCircle size={16} /> },
      { label: 'New This Month', value: '+' + branches.reduce((acc, b) => acc + parseInt(branchPatientData[b.name]?.find(p => p.label === 'New This Month')?.value.replace('+', '') || 0), 0), icon: <Activity size={16} />, trend: 15 },
    ]
    : branchPatientData[activeBranch] || [];

  const todaysPatientsDetail = [
    { label: 'Rahul Sharma', value: '10:00 AM • Confirmed', icon: <UserCircle size={16} /> },
    { label: 'Priya Mani', value: '11:20 AM • Confirmed', icon: <UserCircle size={16} /> },
    { label: 'Amit Singh', value: '02:30 PM • Confirmed', icon: <UserCircle size={16} /> },
    { label: 'Vikram Singh', value: '04:10 PM • Confirmed', icon: <UserCircle size={16} /> },
    { label: 'Neha Gupta', value: '05:00 PM • Pending', icon: <UserCircle size={16} /> },
    { label: 'Suresh Kumar', value: '05:30 PM • Pending', icon: <UserCircle size={16} /> },
    { label: 'Anjali Rao', value: '06:00 PM • Confirmed', icon: <UserCircle size={16} /> },
    { label: 'Rajesh Iyer', value: '06:30 PM • Confirmed', icon: <UserCircle size={16} /> },
    { label: 'Meera Reddy', value: '07:00 PM • Confirmed', icon: <UserCircle size={16} /> },
    { label: 'Kamal Hasan', value: '07:30 PM • Confirmed', icon: <UserCircle size={16} /> },
    { label: 'Sanya Malhotra', value: '08:00 PM • Confirmed', icon: <UserCircle size={16} /> },
    { label: 'Vijay Sethupathi', value: '08:30 PM • Confirmed', icon: <UserCircle size={16} /> },
  ];

  const openSlotsDetail = [
    { label: 'Morning Slot', value: '09:00 AM - 09:30 AM', icon: <Clock size={16} /> },
    { label: 'Morning Slot', value: '09:30 AM - 10:00 AM', icon: <Clock size={16} /> },
    { label: 'Afternoon Slot', value: '01:00 PM - 01:30 PM', icon: <Clock size={16} /> },
    { label: 'Afternoon Slot', value: '01:30 PM - 02:00 PM', icon: <Clock size={16} /> },
  ];

  const branchSpecificAppointments = {
    'Anna Nagar': [
      { label: 'Rahul Sharma', value: '09:00 AM • Routine Checkup', icon: <UserCircle size={16} /> },
      { label: 'Priya Mani', value: '10:30 AM • Consultation', icon: <UserCircle size={16} /> },
      { label: 'Amit Singh', value: '11:45 AM • Follow-up', icon: <UserCircle size={16} /> },
      { label: 'Vikram Singh', value: '12:30 PM • Heart Checkup', icon: <UserCircle size={16} /> },
      { label: 'Neha Gupta', value: '02:00 PM • Pending', icon: <UserCircle size={16} /> },
    ],
    'Velachery': [
      { label: 'Suresh Kumar', value: '09:15 AM • Dental', icon: <UserCircle size={16} /> },
      { label: 'Anjali Rao', value: '11:00 AM • Pediatric', icon: <UserCircle size={16} /> },
      { label: 'Rajesh Iyer', value: '01:30 PM • Ortho', icon: <UserCircle size={16} /> },
    ]
  };

  const branchSpecificDoctors = {
    'Anna Nagar': [
      { label: 'Dr. Sarah Wilson', value: 'Cardiology • Rank 1', icon: <Stethoscope size={16} /> },
      { label: 'Dr. James Chen', value: 'Neurology • Rank 2', icon: <Stethoscope size={16} /> },
      { label: 'Dr. Michael Ross', value: 'General Medicine', icon: <Stethoscope size={16} /> },
      { label: 'Dr. Emily Carter', value: 'Pediatrics', icon: <Stethoscope size={16} /> },
    ],
    'Velachery': [
      { label: 'Dr. Lisa Ray', value: 'Dermatology', icon: <Stethoscope size={16} /> },
      { label: 'Dr. Robert Fox', value: 'Orthopedics', icon: <Stethoscope size={16} /> },
      { label: 'Dr. Anita Roy', value: 'Gynecology', icon: <Stethoscope size={16} /> },
    ]
  };

  const doctorSpecificBookedData = {
    'Dr. Ravi': [
      { label: 'Karthik Raja', value: '09:00 AM • Routine', icon: <UserCircle size={16} /> },
      { label: 'Suresh Raina', value: '10:15 AM • Follow-up', icon: <UserCircle size={16} /> },
      { label: 'Venkat Prabhu', value: '11:30 AM • Consultation', icon: <UserCircle size={16} /> },
      { label: 'Dinesh Karthik', value: '02:00 PM • Routine', icon: <UserCircle size={16} /> },
      { label: 'Ravichandran Ashwin', value: '03:45 PM • Post-op', icon: <UserCircle size={16} /> },
    ],
    'Dr. Meena': [
      { label: 'Shanthi Devi', value: '10:00 AM • Pediatric', icon: <UserCircle size={16} /> },
      { label: 'Laxmi Iyer', value: '11:45 AM • Routine', icon: <UserCircle size={16} /> },
      { label: 'Revathi S.', value: '01:30 PM • Consultation', icon: <UserCircle size={16} /> },
    ],
    'Dr. Suresh': [
      { label: 'Murali Kumar', value: '09:30 AM • Ortho', icon: <UserCircle size={16} /> },
      { label: 'Prakash Raj', value: '12:00 PM • Follow-up', icon: <UserCircle size={16} /> },
    ],
    'Dr. Priya': [
      { label: 'Anitha Rao', value: '10:45 AM • Derma', icon: <UserCircle size={16} /> },
      { label: 'Kavitha S.', value: '01:15 PM • Routine', icon: <UserCircle size={16} /> },
      { label: 'Deepa Mani', value: '03:30 PM • Consultation', icon: <UserCircle size={16} /> },
    ]
  };

  const doctorAvailableSlots = [
    { label: 'Early Morning', value: '08:00 AM - 08:30 AM', icon: <Clock size={16} /> },
    { label: 'Mid Morning', value: '10:30 AM - 11:00 AM', icon: <Clock size={16} /> },
    { label: 'Late Afternoon', value: '04:00 PM - 04:30 PM', icon: <Clock size={16} /> },
    { label: 'Evening', value: '06:30 PM - 07:00 PM', icon: <Clock size={16} /> },
  ];




  const handleAddClinic = (newClinic) => {
    setBranches([...branches, {
      name: newClinic.name,
      appointments: 0,
      slots: 20,
      doctors: 1, // Default manager as doctor for demo
      activeStaff: 5,
      totalPatients: 0
    }]);
  };





  const doctorData = {
    'Anna Nagar': [
      { name: 'Dr. Ravi', booked: 8, slots: 2, next: '4:30 PM' },
      { name: 'Dr. Meena', booked: 5, slots: 6, next: '11:15 AM' },
      { name: 'Dr. Anita', booked: 5, slots: 0, next: 'Tomorrow' },
    ],
    'Velachery': [
      { name: 'Dr. Suresh', booked: 4, slots: 8, next: '2:00 PM' },
      { name: 'Dr. Priya', booked: 6, slots: 4, next: '3:45 PM' },
    ],
  };

  const myAppointments = [
    { name: 'John Doe', time: '10:00 AM', type: 'Heart Checkup', status: 'Confirmed', age: 45, gender: 'Male', vitals: { bp: '130/85', sugar: '105', temp: '98.4' }, history: 'Hypertension patient since 2021. Generally stable.' },
    { name: 'Sarah Lee', time: '11:15 AM', type: 'Consultation', status: 'Pending', age: 28, gender: 'Female', vitals: { bp: '110/70', sugar: '88', temp: '98.6' }, history: 'First time visit. Migraine complaints.' },
    { name: 'Mike Ross', time: '04:30 PM', type: 'Follow up', status: 'Confirmed', age: 34, gender: 'Male', vitals: { bp: '120/80', sugar: '92', temp: '97.9' }, history: 'Post-surgery follow up. Recovery on track.' },
    { name: 'Rachel Zane', time: '05:45 PM', type: 'Routine', status: 'Confirmed', age: 31, gender: 'Female', vitals: { bp: '115/75', sugar: '90', temp: '98.2' }, history: 'Annual wellness exam.' },
  ];

  const drModeAppointments = {
    'Anna Nagar': [
      { id: 1, patient: 'Rahul Sharma', time: '09:00 AM', type: 'Routine Checkup', status: 'Confirmed', duration: '30m', doctor: 'Dr. Sarah Wilson' },
      { id: 2, patient: 'Priya Mani', time: '10:30 AM', type: 'Consultation', status: 'Confirmed', duration: '45m', doctor: 'Dr. James Chen' },
      { id: 3, patient: 'Amit Singh', time: '11:45 AM', type: 'Follow-up', status: 'Pending', duration: '20m', doctor: 'Dr. Sarah Wilson' },
      { id: 4, patient: 'Vikram Singh', time: '12:30 PM', type: 'Heart Checkup', status: 'Confirmed', duration: '60m', doctor: 'Dr. Michael Ross' },
      { id: 5, patient: 'Neha Gupta', time: '02:00 PM', type: 'Initial Visit', status: 'Confirmed', duration: '30m', doctor: 'Dr. Emily Carter' },
    ],
    'Velachery': [
      { id: 6, patient: 'Suresh Kumar', time: '09:15 AM', type: 'Dental Surgery', status: 'Confirmed', duration: '45m', doctor: 'Dr. Lisa Ray' },
      { id: 7, patient: 'Anjali Rao', time: '11:00 AM', type: 'Pediatric Check', status: 'Confirmed', duration: '30m', doctor: 'Dr. Robert Fox' },
      { id: 8, patient: 'Rajesh Iyer', time: '01:30 PM', type: 'Ortho Consultation', status: 'Confirmed', duration: '30m', doctor: 'Dr. Robert Fox' },
      { id: 9, patient: 'Meera Reddy', time: '03:00 PM', type: 'Follow-up', status: 'Confirmed', duration: '15m', doctor: 'Dr. Anita Roy' },
    ]
  };

  const handleApptClick = (appt) => {
    setSelectedAppt(appt);
    setIsApptModalOpen(true);
  };

  const handleQuickAdd = (drName) => {
    setEnrollInitialData({ branch: selectedBranch, doctor: drName });
    setIsEnrollModalOpen(true);
  };

  const handleBranchStatClick = (type, branchName) => {
    if (type === 'Map') {
      setSelectedLocationBranch(branchName);
      setLocationModalOpen(true);
      return;
    }

    if (type === 'Details') {
      setSelectedBranch(branchName);
      return;
    }

    let modalTitle = '';
    let modalData = [];
    let modalColor = '#10b981';

    switch (type) {
      case 'Appointments':
        modalTitle = `${branchName} - Today's Appointments`;
        modalData = branchSpecificAppointments[branchName] || [];
        modalColor = '#10b981';
        break;
      case 'Open Slots':
        modalTitle = `${branchName} - Available Slots`;
        modalData = openSlotsDetail;
        modalColor = '#6366f1';
        break;
      case 'Doctors':
        modalTitle = `${branchName} - Specialist Team`;
        modalData = branchSpecificDoctors[branchName] || [];
        modalColor = '#f59e0b';
        break;
      default:
        break;
    }

    setStatModal({ isOpen: true, title: modalTitle, data: modalData, color: modalColor });
  };

  const handleDoctorStatClick = (type, doctorName) => {
    let modalTitle = '';
    let modalData = [];
    let modalColor = '#10b981';

    if (type === 'Booked') {
      modalTitle = `${doctorName} - Today's Patients`;
      modalData = doctorSpecificBookedData[doctorName] || [
        { label: 'Sample Patient', value: '10:00 AM • Routine', icon: <UserCircle size={16} /> },
        { label: 'Another Patient', value: '11:00 AM • Follow-up', icon: <UserCircle size={16} /> }
      ];
      modalColor = '#10b981';
    } else {
      modalTitle = `${doctorName} - Available Time Slots`;
      modalData = doctorAvailableSlots;
      modalColor = '#6366f1';
    }

    setStatModal({ isOpen: true, title: modalTitle, data: modalData, color: modalColor });
  };

  return (
    <div className="page dashboard-page">
      <AnimatePresence mode="wait">
        {isDrMode ? (
          /* DR MODE PROFESSIONAL DASHBOARD */
          <motion.div
            key="dr-mode"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="dr-mode-dashboard"
          >
            <header className="page-header dr-mode-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                <button onClick={() => setIsDrMode(false)} className="back-btn"><ArrowLeft size={20} /></button>
                <div>
                  <h1>My Appointments</h1>
                  <p style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: '700' }}>Doctor's Professional Suite</p>
                </div>
              </div>
              <div className="branch-selector-dr-mode">
                {['Anna Nagar', 'Velachery'].map(b => (
                  <button
                    key={b}
                    onClick={() => setDrModeBranch(b)}
                    className={`branch-tab-mini ${drModeBranch === b ? 'active' : ''}`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </header>

            <CalendarStrip selectedDate={selectedDate} onChange={setSelectedDate} onOpenPicker={() => setIsDatePickerOpen(true)} />

            <div className="professional-calendar-container glass">
              <div className="calendar-header-pro">
                <div className="pro-title">
                  <Calendar size={18} />
                  <h3>Agenda - {selectedDate.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}</h3>
                </div>
                <div className="pro-stats">
                  <span>{drModeAppointments[drModeBranch]?.length || 0} Appts</span>
                </div>
              </div>

              <div className="agenda-grid">
                {drModeAppointments[drModeBranch] && Object.entries(
                  drModeAppointments[drModeBranch].reduce((acc, appt) => {
                    const dr = appt.doctor;
                    if (!acc[dr]) acc[dr] = [];
                    acc[dr].push(appt);
                    return acc;
                  }, {})
                ).map(([doctorName, appointments], groupIndex) => (
                  <div key={doctorName} className="doctor-group">
                    <div className="doctor-group-header">
                      <Stethoscope size={14} />
                      <span>{doctorName}'s Agenda</span>
                      <div className="appt-count-badge">{appointments.length} Appointments</div>
                    </div>
                    {appointments.map((appt, i) => (
                      <motion.div
                        key={appt.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="agenda-item"
                      >
                        <div className="agenda-time">
                          <span className="time-main">{appt.time.split(' ')[0]}</span>
                          <span className="time-ampm">{appt.time.split(' ')[1]}</span>
                          <div className="agenda-dot"></div>
                        </div>
                        <div className={`agenda-card ${appt.status.toLowerCase()}`}>
                          <div className="card-top">
                            <h4>{appt.patient}</h4>
                            <span className="duration-tag">{appt.duration}</span>
                          </div>
                          <div className="card-bottom">
                            <div className="dr-info-mini">
                              <p>{appt.type}</p>
                            </div>
                            <span className={`status-tag ${appt.status.toLowerCase()}`}>{appt.status}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ))}
                {(!drModeAppointments[drModeBranch] || drModeAppointments[drModeBranch].length === 0) && (
                  <div className="no-appts">
                    <Clock size={32} />
                    <p>No appointments scheduled for this branch today.</p>
                  </div>
                )}
              </div>
            </div>


            <style jsx>{`
              .dr-mode-dashboard { padding-bottom: 80px; }
              .dr-mode-header { margin-bottom: 20px; display: flex; flex-direction: column; gap: 12px; align-items: stretch; }
              @media (min-width: 600px) { .dr-mode-header { flex-direction: row; } }
              .branch-selector-dr-mode { display: flex; gap: 4px; background: #f1f5f9; padding: 4px; border-radius: 12px; overflow-x: auto; }
              .branch-tab-mini { flex: 1; min-width: 80px; padding: 6px 10px; border-radius: 8px; font-size: 11px; font-weight: 700; border: none; background: transparent; cursor: pointer; color: #64748b; transition: all 0.2s; white-space: nowrap; }
              .branch-tab-mini.active { background: white; color: var(--primary); box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
              
              .professional-calendar-container { background: white; border-radius: 24px; padding: 20px; border: 1px solid var(--border-color); margin-bottom: 24px; }
              .calendar-header-pro { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid #f1f5f9; padding-bottom: 15px; flex-wrap: wrap; gap: 10px; }
              .pro-title { display: flex; align-items: center; gap: 10px; color: var(--text-main); flex: 1; min-width: 150px; }
              .pro-title h3 { margin: 0; font-size: 15px; font-weight: 800; }
              .pro-stats span { font-size: 10px; font-weight: 700; color: white; background: var(--primary); padding: 4px 10px; border-radius: 100px; white-space: nowrap; }
              
              .agenda-grid { display: flex; flex-direction: column; gap: 0; position: relative; }
              .agenda-grid::after { content: ''; position: absolute; left: 65px; top: 0; bottom: 0; width: 1px; background: #f1f5f9; z-index: 1; }
              .agenda-item { display: flex; gap: 20px; position: relative; z-index: 2; margin-bottom: 15px; }
              .agenda-time { min-width: 50px; display: flex; flex-direction: column; align-items: flex-end; padding-top: 5px; position: relative; }
              .time-main { font-size: 14px; font-weight: 800; color: var(--text-main); line-height: 1; }
              .time-ampm { font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; }
              .agenda-dot { position: absolute; right: -13px; top: 12px; width: 6px; height: 6px; border-radius: 50%; background: var(--primary); border: 2px solid white; box-shadow: 0 0 0 2px #f1f5f9; }
              
              .agenda-card { flex: 1; background: #f8fafc; border-radius: 16px; padding: 12px 14px; border: 1px solid transparent; transition: all 0.2s; }
              .agenda-card:hover { transform: translateX(5px); background: white; border-color: var(--primary-light); box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
              .agenda-card.pending { border-left: 4px solid #f59e0b; }
              .agenda-card.confirmed { border-left: 4px solid var(--primary); }
              
              .card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 4px; }
              .card-top h4 { margin: 0; font-size: 14px; font-weight: 800; color: var(--text-main); }
              .duration-tag { font-size: 10px; font-weight: 700; color: var(--text-muted); background: #eee; padding: 2px 6px; border-radius: 4px; }
              .card-bottom { display: flex; justify-content: space-between; align-items: center; }
              .card-bottom p { margin: 0; font-size: 12px; color: #64748b; font-weight: 500; }
              .dr-info-mini { display: flex; flex-direction: column; gap: 2px; }
              .booked-with { font-size: 10px; color: var(--primary); font-weight: 700; }
              .status-tag { font-size: 9px; font-weight: 800; text-transform: uppercase; padding: 2px 6px; border-radius: 4px; }
              .status-tag.confirmed { color: var(--primary); background: var(--primary-light); }
              .status-tag.pending { color: #f59e0b; background: #fffbeb; }
              
              .no-appts { text-align: center; padding: 40px 0; color: var(--text-muted); }
              .no-appts p { font-size: 13px; font-weight: 600; margin-top: 10px; }
              

              .doctor-group { margin-bottom: 30px; }
              .doctor-group-header { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; padding: 10px 14px; background: var(--primary-light); border-radius: 12px; color: var(--primary); }
              .doctor-group-header span { font-size: 13px; font-weight: 800; }
              .appt-count-badge { margin-left: auto; font-size: 9px; font-weight: 800; text-transform: uppercase; background: white; padding: 2px 8px; border-radius: 6px; }
            `}</style>
          </motion.div>
        ) : user?.role === 'staff' ? (
          /* STAFF VIEW */
          !selectedBranch ? (
            <motion.div
              key="staff"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              style={{ width: '100%' }}
            >
              <header className="dashboard-header">
                <div className="header-top">
                  <div className="user-welcome">
                    <h2>Clinic</h2>
                    <p>Simplified Booking</p>
                  </div>
                </div>

                <div className="branch-selector-container" style={{ marginTop: '8px' }}>
                  <div className="branch-pills">
                    <button
                      className={`branch-pill ${activeBranch === 'All' ? 'active' : ''}`}
                      onClick={() => setActiveBranch('All')}
                    >
                      All Branch
                    </button>
                    {branches.map(b => (
                      <button
                        key={b.name}
                        className={`branch-pill ${activeBranch === b.name ? 'active' : ''}`}
                        onClick={() => setActiveBranch(b.name)}
                      >
                        {b.name}
                      </button>
                    ))}
                  </div>
                </div>

              </header>

              <section className="stats-grid">
                <StatCard
                  icon={Activity}
                  label="Total Staffs"
                  value={activeBranch === 'All' ? branches.reduce((acc, b) => acc + b.activeStaff, 0).toString() : branches.find(b => b.name === activeBranch)?.activeStaff.toString()}
                  color="#10b981"
                  trend={12}
                  onClick={() => setStatModal({ isOpen: true, title: activeBranch === 'All' ? 'Global Active Staffs' : `${activeBranch} Staffs`, data: activeStaffData, color: '#10b981' })}
                />
                <StatCard
                  icon={Users}
                  label="Total Patients"
                  value={activeBranch === 'All' ? branches.reduce((acc, b) => acc + b.totalPatients, 0).toLocaleString() : branches.find(b => b.name === activeBranch)?.totalPatients.toLocaleString()}
                  color="#6366f1"
                  trend={15}
                  onClick={() => setStatModal({ isOpen: true, title: activeBranch === 'All' ? 'Global Patients' : `${activeBranch} Patients`, data: totalPatientsData, color: '#6366f1' })}
                />
              </section>

              <section className="branch-section">
                <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3><Hospital size={20} /> Branch Overview</h3>
                  <button onClick={() => setIsAddClinicModalOpen(true)} className="view-all-btn">+ Add Branch</button>
                </div>

                <div className="branch-list-vertical" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {branches.map(b => (
                    <BranchCard
                      key={b.name}
                      {...b}
                      onStatClick={handleBranchStatClick}
                    />
                  ))}
                </div>
              </section>

              <BranchLocationDetailModal
                isOpen={locationModalOpen}
                onClose={() => setLocationModalOpen(false)}
                branchName={selectedLocationBranch}
              />
            </motion.div>
          ) : (
            <motion.div key="staff-branch-detail" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <header className="dashboard-header">
                <div className="header-top">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button onClick={() => setSelectedBranch(null)} className="back-btn-mini"><ArrowLeft size={16} /></button>
                    <div className="user-welcome">
                      <h2>{selectedBranch}</h2>
                      <p>Branch Statistics</p>
                    </div>
                  </div>
                </div>
              </header>

              <section className="stats-grid">
                <StatCard
                  icon={Activity}
                  label="Active Staffs"
                  value={branches.find(b => b.name === selectedBranch)?.activeStaff || '0'}
                  color="#10b981"
                  onClick={() => setStatModal({ isOpen: true, title: `${selectedBranch} - Active Staffs`, data: branchActiveStaff[selectedBranch] || [], color: '#10b981' })}
                />
                <StatCard
                  icon={Users}
                  label="Total Patients"
                  value={branches.find(b => b.name === selectedBranch)?.totalPatients.toLocaleString() || '0'}
                  color="#6366f1"
                  onClick={() => setStatModal({ isOpen: true, title: `${selectedBranch} - Patient Demographics`, data: branchPatientData[selectedBranch] || [], color: '#6366f1' })}
                />
              </section>

              <section className="doctor-list">
                <div className="section-header">
                  <h3><Stethoscope size={20} /> Doctor Availability</h3>
                </div>
                {doctorData[selectedBranch] ? doctorData[selectedBranch].map(dr => (
                  <DoctorBreakdownCard
                    key={dr.name}
                    {...dr}
                    onQuickAdd={handleQuickAdd}
                    onStatClick={handleDoctorStatClick}
                  />
                )) : (
                  <div className="glass" style={{ padding: '20px', textAlign: 'center', borderRadius: '16px', gridColumn: '1 / -1' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>No doctor data available for this branch.</p>
                  </div>
                )}
              </section>
            </motion.div>
          )
        ) : (
          /* DOCTOR VIEW */
          <motion.div
            key="doctor"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <header className="dashboard-header">
              <div className="header-top">
                <div className="user-welcome">
                  <h2>{user?.name}</h2>
                  <p>{user?.specialty}</p>
                </div>
              </div>

              <div className="branch-selector-container">
                <div className="branch-pills">
                  <button
                    className={`branch-pill ${activeBranch === 'All' ? 'active' : ''}`}
                    onClick={() => setActiveBranch('All')}
                  >
                    All Branches
                  </button>
                  {branches.map(b => (
                    <button
                      key={b.name}
                      className={`branch-pill ${activeBranch === b.name ? 'active' : ''}`}
                      onClick={() => setActiveBranch(b.name)}
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
              </div>
            </header>

            <CalendarStrip selectedDate={selectedDate} onChange={setSelectedDate} onOpenPicker={() => setIsDatePickerOpen(true)} />

            <section className="stats-grid doctor-stats">
              <StatCard
                icon={Users}
                label="Today's Patients"
                value="12"
                color="#10b981"
                onClick={() => setStatModal({ isOpen: true, title: "Today's Patient List", data: todaysPatientsDetail, color: '#10b981' })}
              />
              <StatCard
                icon={Calendar}
                label="Open Slots"
                value="4"
                color="#6366f1"
                onClick={() => setStatModal({ isOpen: true, title: "Available Time Slots", data: openSlotsDetail, color: '#6366f1' })}
              />
              <StatCard
                icon={Clock}
                label="Next Patient"
                value={myAppointments[0].time.split(' ')[0]}
                color="#f59e0b"
                onClick={() => handleApptClick(myAppointments[0])}
              />
            </section>

            <section className="appointments-section">
              <div className="section-header">
                <h3>My Appointments</h3>
              </div>
              <div className="appt-list">
                {myAppointments.map(appt => (
                  <AppointmentItem key={appt.name} {...appt} onClick={() => handleApptClick(appt)} />
                ))}
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      <AddDoctorModal
        isOpen={isAddDoctorModalOpen}
        onClose={() => setIsAddDoctorModalOpen(false)}
      />

      <AddEmployeeModal
        isOpen={isAddEmployeeModalOpen}
        onClose={() => setIsAddEmployeeModalOpen(false)}
      />

      <AddClinicModal
        isOpen={isAddClinicModalOpen}
        onClose={() => setIsAddClinicModalOpen(false)}
        onAdd={handleAddClinic}
      />





      {/* Multi-Action FAB */}
      <div className="fab-container">
        <AnimatePresence>
          {isFabOpen && (
            <div className="fab-menu">
              <motion.button
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="fab-item doctor"
                onClick={() => {
                  setIsAddDoctorModalOpen(true);
                  setIsFabOpen(false);
                }}
              >
                <Stethoscope size={20} />
                <span className="fab-label">Doctor</span>
              </motion.button>

              <motion.button
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.8 }}
                transition={{ delay: 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="fab-item staff"
                onClick={() => {
                  setIsAddEmployeeModalOpen(true);
                  setIsFabOpen(false);
                }}
              >
                <Briefcase size={20} />
                <span className="fab-label">Staff</span>
              </motion.button>

              <motion.button
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.8 }}
                transition={{ delay: 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="fab-item enroll"
                onClick={() => {
                  setEnrollInitialData({ branch: activeBranch !== 'All' ? activeBranch : '', doctor: '' });
                  setIsEnrollModalOpen(true);
                  setIsFabOpen(false);
                }}
              >
                <UserPlus size={20} />
                <span className="fab-label">Enroll</span>
              </motion.button>
            </div>
          )}
        </AnimatePresence>

        <button
          className={`fab-main-btn ${isFabOpen ? 'active' : ''}`}
          onClick={() => setIsFabOpen(!isFabOpen)}
        >
          <motion.div
            animate={{ rotate: isFabOpen ? 45 : 0 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            <Plus size={28} />
          </motion.div>
        </button>
      </div>

      <QuickEnrollModal
        isOpen={isEnrollModalOpen}
        onClose={() => setIsEnrollModalOpen(false)}
        initialBranch={enrollInitialData.branch}
        initialDoctor={enrollInitialData.doctor}
      />

      <StatDetailModal
        isOpen={statModal.isOpen}
        onClose={() => setStatModal({ ...statModal, isOpen: false })}
        title={statModal.title}
        data={statModal.data}
        color={statModal.color}
        onItemClick={handleStatItemClick}
      />

      <SubStatDetailModal
        isOpen={subStatModal.isOpen}
        onClose={() => setSubStatModal({ ...subStatModal, isOpen: false })}
        title={subStatModal.title}
        data={subStatModal.data}
        color={subStatModal.color}
      />


      <DatePickerModal
        isOpen={isDatePickerOpen}
        onClose={() => setIsDatePickerOpen(false)}
        selectedDate={selectedDate}
        onSelect={setSelectedDate}
      />

      <AppointmentDetailModal
        isOpen={isApptModalOpen}
        onClose={() => setIsApptModalOpen(false)}
        appt={selectedAppt}
      />

    </div>
  );
};

export default Dashboard;
