import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Stethoscope,
  Activity,
  Heart,
  Zap,
  Sparkles,
  Brain,
  Eye,
  Ear,
  Target,
  Baby,
  Bone,
  Hospital,
  MapPin,
  UserCircle,
  Star,
  X,
  Award,
  GraduationCap,
  CheckCircle2,
  BookOpen,
  ShieldCheck,
  AlertCircle,
  CalendarDays,
  XCircle,
  Clock,
  Plus
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import QuickEnrollModal from '../components/QuickEnrollModal';

const DoctorCard = ({ name, specialty, rating, emoji, onClick, onBook }) => (
  <motion.div
    whileHover={{ y: -5, scale: 1.02 }}
    whileTap={onClick ? { scale: 0.98 } : {}}
    onClick={onClick}
    className="doctor-card glass clickable"
  >
    <div className="doctor-image-container">
      <div className="doctor-emoji">{React.isValidElement(emoji) ? React.cloneElement(emoji, { size: 48 }) : <UserCircle size={48} />}</div>
      <div className="rating-badge">
        <Star size={10} fill="currentColor" />
        <span>{rating}</span>
      </div>
    </div>
    <div className="doctor-info">
      <p className="dr-name">{name}</p>
      <p className="dr-specialty">{specialty}</p>
      <button
        className="book-slot-btn"
        onClick={(e) => {
          e.stopPropagation();
          onBook();
        }}
      >
        Book Slot
      </button>
    </div>
    <style jsx>{`
      .doctor-card { padding: 10px; border-radius: var(--radius-md); display: flex; flex-direction: column; gap: 6px; cursor: pointer; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); background: white; border: 1px solid var(--border-color); box-shadow: 0 2px 4px -1px rgb(0 0 0 / 0.05); height: 100%; }
      .doctor-card:hover { border-color: var(--primary); box-shadow: 0 6px 12px -3px rgb(0 0 0 / 0.05); transform: translateY(-2px); }
      .doctor-image-container { position: relative; height: 90px; border-radius: 12px; overflow: hidden; background: var(--primary-light); display: flex; align-items: center; justify-content: center; color: var(--primary); }
      .doctor-emoji { transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); display: flex; align-items: center; justify-content: center; opacity: 0.9; }
      .doctor-card:hover .doctor-emoji { transform: scale(1.1) translateY(-2px); opacity: 1; }
      .rating-badge { position: absolute; top: 6px; right: 6px; background: white; padding: 2px 6px; border-radius: 6px; display: flex; align-items: center; gap: 2px; font-size: 10px; font-weight: 700; color: #f59e0b; border: 1px solid #fef3c7; }
      .dr-name { font-weight: 700; font-size: 14px; margin-bottom: 0; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .dr-specialty { font-size: 11px; color: var(--text-muted); margin-bottom: 8px; font-weight: 500; }
      .book-slot-btn { width: 100%; padding: 8px; background: var(--primary-light); color: var(--primary); border-radius: 10px; font-size: 11px; font-weight: 700; transition: all 0.2s; margin-top: auto; }
      .book-slot-btn:hover { background: var(--primary); color: white; }
    `}</style>
  </motion.div>
);

const DoctorDetailModal = ({ isOpen, onClose, doctor, onBook }) => {
  const [activeTab, setActiveTab] = useState('About');

  const dummyReviews = [
    { id: 1, name: 'Sarah J.', rating: 5, comment: 'Dr. Miller is incredibly patient and explained everything clearly. Highly recommend!', date: '2 weeks ago' },
    { id: 2, name: 'Michael R.', rating: 4, comment: 'Very professional. The clinic staff was also very helpful.', date: '1 month ago' },
    { id: 3, name: 'Emma W.', rating: 5, comment: 'Best neurological consultation I have had. Very thorough.', date: '3 days ago' }
  ];

  return (
    <AnimatePresence>
      {isOpen && doctor && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay">
          <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="detail-modal glass">
            <div className="modal-header">
              <h3>Doctor Profile</h3>
              <button onClick={onClose} className="close-btn"><X size={20} /></button>
            </div>

            <div className="profile-hero">
              <div className="hero-avatar">{React.isValidElement(doctor.emoji) ? React.cloneElement(doctor.emoji, { size: 32 }) : <UserCircle size={32} />}</div>
              <div className="hero-info">
                <h4>{doctor.name}</h4>
                <p className="specialty-pill">{doctor.specialty}</p>
                <div className="rating-row">
                  <Star size={14} fill="#f59e0b" color="#f59e0b" />
                  <span>{doctor.rating} Rating</span>
                  <span className="dot"></span>
                  <span>{doctor.experience || '12+'} Yrs Exp</span>
                </div>
              </div>
            </div>

            <div className="profile-tabs">
              <div className={`tab ${activeTab === 'About' ? 'active' : ''}`} onClick={() => setActiveTab('About')}>About</div>
              <div className={`tab ${activeTab === 'Reviews' ? 'active' : ''}`} onClick={() => setActiveTab('Reviews')}>Reviews</div>
            </div>

            <div className="tab-content">
              {activeTab === 'About' ? (
                <>
                  <div className="info-section">
                    <div className="sec-header">
                      <Award size={16} />
                      <span>Bio</span>
                    </div>
                    <p className="bio-text">{doctor.bio || "Leading specialist with extensive experience in clinical excellence and patient care."}</p>
                  </div>
                  <div className="info-section">
                    <div className="sec-header">
                      <GraduationCap size={16} />
                      <span>Education</span>
                    </div>
                    <p className="bio-text">{doctor.education || "MD - Internal Medicine, AIIMS New Delhi"}</p>
                  </div>
                  <div className="stats-row">
                    <div className="s-item"><Users size={18} /><strong>500+</strong><span>Patients</span></div>
                    <div className="s-item"><CheckCircle2 size={18} /><strong>98%</strong><span>Success</span></div>
                    <div className="s-item"><BookOpen size={18} /><strong>15+</strong><span>Papers</span></div>
                  </div>
                </>
              ) : (
                <div className="reviews-list">
                  {dummyReviews.map(review => (
                    <div key={review.id} className="review-item">
                      <div className="review-header">
                        <span className="reviewer-name">{review.name}</span>
                        <div className="stars">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} fill={i < review.rating ? "#f59e0b" : "transparent"} color={i < review.rating ? "#f59e0b" : "#cbd5e1"} />
                          ))}
                        </div>
                      </div>
                      <p className="review-comment">{review.comment}</p>
                      <span className="review-date">{review.date}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button onClick={() => { onClose(); onBook(); }} className="main-book-btn">Book Appointment Now</button>
          </motion.div>

          <style jsx>{`
            .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.3); z-index: 2500; display: flex; align-items: flex-end; justify-content: center; backdrop-filter: blur(2px); }
            .detail-modal { width: 100%; max-width: 480px; background: white; border-radius: 20px 20px 0 0; padding: 20px 20px 32px; box-shadow: 0 -10px 40px rgba(0,0,0,0.05); border: 1px solid var(--border-color); }
            .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
            .close-btn { background: #f1f5f9; padding: 10px; border-radius: 50%; color: #64748b; transition: all 0.2s; border: none; cursor: pointer; }
            .close-btn:hover { background: #e2e8f0; color: var(--text-main); }
            .profile-hero { display: flex; gap: 20px; align-items: center; margin-bottom: 24px; }
            .hero-avatar { width: 60px; height: 60px; border-radius: 14px; background: var(--primary-light); color: var(--primary); display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: 800; border: 1px solid #dcfce7; }
            .hero-info h4 { font-size: 18px; font-weight: 800; margin: 0 0 2px; color: var(--text-main); }
            .specialty-pill { font-size: 12px; color: var(--primary); font-weight: 700; background: var(--primary-light); display: inline-block; padding: 6px 12px; border-radius: 10px; margin-bottom: 8px; }
            .rating-row { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text-muted); font-weight: 600; }
            .dot { width: 4px; height: 4px; border-radius: 50%; background: #cbd5e1; }
            .profile-tabs { display: flex; gap: 24px; border-bottom: 1px solid #f1f5f9; margin-bottom: 20px; }
            .tab { padding: 10px 0; font-size: 14px; font-weight: 700; color: var(--text-muted); position: relative; cursor: pointer; transition: all 0.2s; }
            .tab.active { color: var(--primary); }
            .tab.active::after { content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 2px; background: var(--primary); }
            .tab-content { min-height: 200px; }
            .info-section { margin-bottom: 24px; }
            .sec-header { display: flex; align-items: center; gap: 8px; color: var(--text-main); font-weight: 700; font-size: 15px; margin-bottom: 10px; }
            .bio-text { font-size: 14px; color: var(--text-muted); line-height: 1.6; }
            .stats-row { display: flex; justify-content: space-between; background: #f8fafc; padding: 20px; border-radius: 18px; margin-bottom: 32px; border: 1px solid #f1f5f9; }
            .s-item { display: flex; flex-direction: column; align-items: center; gap: 4px; }
            .s-item strong { font-size: 16px; font-weight: 800; color: var(--text-main); }
            .s-item span { font-size: 10px; color: var(--text-muted); font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }
            .s-item :global(svg) { color: var(--primary); margin-bottom: 4px; opacity: 0.8; }
            .reviews-list { display: flex; flex-direction: column; gap: 16px; margin-bottom: 24px; }
            .review-item { padding: 16px; background: #f8fafc; border-radius: 14px; border: 1px solid #f1f5f9; }
            .review-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
            .reviewer-name { font-size: 14px; font-weight: 800; color: var(--text-main); }
            .stars { display: flex; gap: 2px; }
            .review-comment { font-size: 13px; color: var(--text-muted); line-height: 1.5; margin: 0 0 8px; }
            .review-date { font-size: 11px; color: var(--text-muted); opacity: 0.7; font-weight: 600; }
            .main-book-btn { width: 100%; padding: 18px; background: var(--primary); color: white; border-radius: 16px; font-size: 16px; font-weight: 800; transition: all 0.2s; box-shadow: 0 10px 20px rgba(16, 185, 129, 0.15); border: none; cursor: pointer; }
            .main-book-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 25px rgba(16, 185, 129, 0.2); }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Doctors = () => {
  const { user } = useAuth();
  const [isAvailableToday, setIsAvailableToday] = useState(true);
  const [activeDay, setActiveDay] = useState('Mon');
  const [weeklySlots, setWeeklySlots] = useState({
    Mon: ['09:00 AM', '09:15 AM', '09:30 AM', '10:00 AM', '10:15 AM', '10:30 AM'],
    Tue: ['09:00 AM', '09:15 AM', '11:00 AM', '11:15 AM'],
    Wed: ['10:00 AM', '10:15 AM', '10:30 AM'],
    Thu: ['09:00 AM', '09:15 AM', '04:00 PM', '04:15 PM'],
    Fri: ['09:00 AM', '09:15 AM', '10:00 AM'],
    Sat: [],
    Sun: []
  });

  const [disabledDates, setDisabledDates] = useState(['2026-02-12']);

  const allPossibleSlots = [
    '09:00 AM', '09:15 AM', '09:30 AM', '09:45 AM',
    '10:00 AM', '10:15 AM', '10:30 AM', '10:45 AM',
    '11:00 AM', '11:15 AM', '11:30 AM', '11:45 AM',
    '04:00 PM', '04:15 PM', '04:30 PM', '04:45 PM'
  ];

  const toggleSlot = (slot) => {
    const currentDaySlots = weeklySlots[activeDay];
    if (currentDaySlots.includes(slot)) {
      setWeeklySlots({ ...weeklySlots, [activeDay]: currentDaySlots.filter(s => s !== slot) });
    } else {
      setWeeklySlots({ ...weeklySlots, [activeDay]: [...currentDaySlots, slot].sort() });
    }
  };

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [detailDoctor, setDetailDoctor] = useState(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [selectedBranch, setSelectedBranch] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const doctors = [
    // Anna Nagar Branch - 10 doctors
    { name: 'Dr. Sarah Wilson', specialty: 'Cardiologist', branch: 'Anna Nagar', rating: 4.8, experience: '15', emoji: <Stethoscope />, bio: 'Expert in heart failure, cardiac imaging, and preventive cardiology with 15 years of world-class experience.' },
    { name: 'Dr. James Miller', specialty: 'Neurologist', branch: 'Anna Nagar', rating: 4.9, experience: '10', emoji: <Brain />, bio: 'Specializing in neuro-oncology and movement disorders. Dedicated to advanced neurological patient care.' },
    { name: 'Dr. Elena Baker', specialty: 'Dermatologist', branch: 'Anna Nagar', rating: 4.7, experience: '8', emoji: <Sparkles />, bio: 'Expert in clinical and aesthetic dermatology, focusing on skin rejuvenation and complex skin conditions.' },
    { name: 'Dr. Robert Fox', specialty: 'Pediatrician', branch: 'Anna Nagar', rating: 4.6, experience: '12', emoji: <Baby />, bio: 'Passionate about child healthcare and development. Providing compassionate care for pediatric patients.' },
    { name: 'Dr. Priya Sharma', specialty: 'Gynecologist', branch: 'Anna Nagar', rating: 4.8, experience: '14', emoji: <Heart />, bio: 'Specializing in high-risk pregnancies and minimally invasive gynecological surgeries.' },
    { name: 'Dr. Rajesh Kumar', specialty: 'Orthopedic', branch: 'Anna Nagar', rating: 4.7, experience: '16', emoji: <Bone />, bio: 'Expert in joint replacement and sports medicine with extensive surgical experience.' },
    { name: 'Dr. Meera Iyer', specialty: 'ENT Specialist', branch: 'Anna Nagar', rating: 4.6, experience: '11', emoji: <Ear />, bio: 'Dedicated to treating ear, nose, and throat disorders with modern techniques.' },
    { name: 'Dr. Amit Patel', specialty: 'Ophthalmologist', branch: 'Anna Nagar', rating: 4.9, experience: '13', emoji: <Eye />, bio: 'Specializing in cataract surgery and retinal disorders with precision care.' },
    { name: 'Dr. Kavita Menon', specialty: 'Psychiatrist', branch: 'Anna Nagar', rating: 4.5, experience: '9', emoji: <Target />, bio: 'Compassionate mental health care with focus on anxiety and depression management.' },
    { name: 'Dr. Suresh Reddy', specialty: 'General Physician', branch: 'Anna Nagar', rating: 4.8, experience: '18', emoji: <Activity />, bio: 'Comprehensive primary care with expertise in chronic disease management.' },

    // Velachery Branch - 10 doctors
    { name: 'Dr. Anita Roy', specialty: 'Cardiologist', branch: 'Velachery', rating: 4.7, experience: '12', emoji: <Heart />, bio: 'Focused on interventional cardiology and heart disease prevention programs.' },
    { name: 'Dr. Vikram Singh', specialty: 'Neurologist', branch: 'Velachery', rating: 4.8, experience: '14', emoji: <Zap />, bio: 'Expert in epilepsy management and stroke rehabilitation.' },
    { name: 'Dr. Deepa Nair', specialty: 'Dermatologist', branch: 'Velachery', rating: 4.6, experience: '10', emoji: <Sparkles />, bio: 'Specializing in cosmetic dermatology and laser treatments.' },
    { name: 'Dr. Karthik Raman', specialty: 'Pediatrician', branch: 'Velachery', rating: 4.9, experience: '11', emoji: <Baby />, bio: 'Child health specialist with focus on vaccination and developmental milestones.' },
    { name: 'Dr. Lakshmi Devi', specialty: 'Gynecologist', branch: 'Velachery', rating: 4.8, experience: '15', emoji: <Heart />, bio: 'Expert in prenatal care and women\'s reproductive health.' },
    { name: 'Dr. Arjun Krishnan', specialty: 'Orthopedic', branch: 'Velachery', rating: 4.7, experience: '13', emoji: <Bone />, bio: 'Specializing in spine surgery and trauma care.' },
    { name: 'Dr. Divya Srinivasan', specialty: 'ENT Specialist', branch: 'Velachery', rating: 4.6, experience: '9', emoji: <Ear />, bio: 'Advanced care for sinus disorders and hearing problems.' },
    { name: 'Dr. Mohan Das', specialty: 'Ophthalmologist', branch: 'Velachery', rating: 4.8, experience: '12', emoji: <Eye />, bio: 'Expert in LASIK surgery and glaucoma management.' },
    { name: 'Dr. Sneha Pillai', specialty: 'Psychiatrist', branch: 'Velachery', rating: 4.7, experience: '10', emoji: <Target />, bio: 'Holistic approach to mental wellness and stress management.' },
    { name: 'Dr. Ramesh Babu', specialty: 'General Physician', branch: 'Velachery', rating: 4.9, experience: '20', emoji: <Activity />, bio: 'Experienced in family medicine and preventive healthcare.' },

    // New Specialists
    { name: 'Dr. Sanjay Gupta', specialty: 'Radiologist', branch: 'Anna Nagar', rating: 4.8, experience: '12', emoji: <Zap />, bio: 'Expert in diagnostic imaging and interventional radiology with precision.' },
    { name: 'Dr. Lisa Chen', specialty: 'Radiologist', branch: 'Velachery', rating: 4.7, experience: '9', emoji: <Zap />, bio: 'Specializing in MRI and CT diagnostics for accurate pathology detection.' },
    { name: 'Dr. Kevin Hart', specialty: 'Urologist', branch: 'Anna Nagar', rating: 4.9, experience: '15', emoji: <ShieldCheck />, bio: 'Specialist in kidney health and minimally invasive urological procedures.' },
    { name: 'Dr. David Kim', specialty: 'Urologist', branch: 'Velachery', rating: 4.7, experience: '11', emoji: <ShieldCheck />, bio: 'Dedicated to comprehensive urological care and patient wellness.' },
    { name: 'Dr. Maria Garcia', specialty: 'Oncologist', branch: 'Anna Nagar', rating: 4.9, experience: '18', emoji: <Target />, bio: 'Dedicated to cancer treatment and research with a patient-centric approach.' },
    { name: 'Dr. John Smith', specialty: 'Oncologist', branch: 'Velachery', rating: 4.8, experience: '14', emoji: <Target />, bio: 'Expert in medical oncology and personalized treatment planning.' },
  ];

  const specialties = ['All', 'Cardiologist', 'Neurologist', 'Dermatologist', 'Pediatrician', 'Gynecologist', 'Orthopedic', 'ENT Specialist', 'Ophthalmologist', 'Psychiatrist', 'General Physician', 'Radiologist', 'Urologist', 'Oncologist'];
  const branches = ['All', 'Anna Nagar', 'Velachery'];

  const filteredDoctors = doctors.filter(dr => {
    const matchesSpecialty = selectedSpecialty === 'All' || dr.specialty === selectedSpecialty;
    const matchesBranch = selectedBranch === 'All' || dr.branch === selectedBranch;
    const matchesSearch = dr.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dr.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSpecialty && matchesBranch && matchesSearch;
  });

  const handleBookInitiate = (dr) => {
    setSelectedDoctor(dr.name);
    setIsBookingOpen(true);
  };

  if (user?.role === 'staff') {
    return (
      <div className="page">
        <header className="page-header">
          <h1>Doctors</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Available Specialists</p>
        </header>
        <div className="search-bar glass">
          <input
            type="text"
            placeholder="Search doctor or specialty..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Branch Filter Tabs */}
        <div className="specialty-selector">
          <div className="specialty-pills">
            {branches.map(br => (
              <button
                key={br}
                onClick={() => setSelectedBranch(br)}
                className={`specialty-pill ${selectedBranch === br ? 'active' : ''}`}
              >
                {br === 'All' ? <><Hospital size={14} /> All Branches</> : <><MapPin size={14} /> {br}</>}
              </button>
            ))}
          </div>
        </div>

        {/* Specialty Filter Tabs */}
        <div className="specialty-selector" style={{ marginTop: '12px' }}>
          <div className="specialty-pills">
            {specialties.map(spec => (
              <button
                key={spec}
                onClick={() => setSelectedSpecialty(spec)}
                className={`specialty-pill ${selectedSpecialty === spec ? 'active' : ''}`}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>

        <div className="doctors-grid">
          {filteredDoctors.map((dr) => (
            <DoctorCard
              key={dr.name}
              {...dr}
              onClick={() => setDetailDoctor(dr)}
              onBook={() => handleBookInitiate(dr)}
            />
          ))}
        </div>

        <DoctorDetailModal
          isOpen={!!detailDoctor}
          onClose={() => setDetailDoctor(null)}
          doctor={detailDoctor}
          onBook={() => handleBookInitiate(detailDoctor)}
        />

        <QuickEnrollModal
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          initialDoctor={`Dr. ${selectedDoctor}`}
        />
        <style jsx>{`
          .page-header { width: 100%; display: flex; flex-direction: column; margin-bottom: 20px; gap: 2px; }
          .search-bar { padding: 14px 20px; border-radius: 16px; margin-bottom: 20px; width: 100%; max-width: 440px; background: white; border: 1px solid var(--border-color); box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05); }
          .search-bar input { width: 100%; border: none; background: transparent; outline: none; font-size: 15px; text-align: center; color: var(--text-main); }
          
          .specialty-selector { width: 100%; max-width: 500px; margin-bottom: 24px; overflow-x: auto; -webkit-overflow-scrolling: touch; }
          .specialty-pills { display: flex; gap: 10px; padding: 4px 10px 12px; justify-content: flex-start; }
          .specialty-pill { padding: 10px 20px; border-radius: 14px; font-size: 14px; font-weight: 600; background: white; color: var(--text-muted); white-space: nowrap; transition: all 0.2s; border: 1px solid var(--border-color); box-shadow: 0 2px 4px rgba(0,0,0,0.02); display: flex; align-items: center; gap: 8px; position: relative; }
          .specialty-pill.active { background: var(--primary); color: white; border-color: var(--primary); box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2); }
          .specialty-pill:hover:not(.active) { border-color: var(--primary); color: var(--primary); background: var(--primary-light); }
          
          .doctors-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 12px; width: 100%; max-width: 1200px; padding: 0 10px 40px; }

          @media (max-width: 380px) {
            .doctors-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
          }
          @media (max-width: 340px) {
            .doctors-grid { grid-template-columns: 1fr; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1>My Slots</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Manage your availability</p>
      </header>

      {/* Quick Availability Toggle */}
      <section className="quick-availability glass">
        <div className="toggle-info">
          <div className={`status-icon ${isAvailableToday ? 'active' : ''}`}>
            {isAvailableToday ? <ShieldCheck size={20} /> : <AlertCircle size={20} />}
          </div>
          <div>
            <h4>Available Today</h4>
            <p>{isAvailableToday ? "Patients can book today" : "Profile hidden for today"}</p>
          </div>
        </div>
        <button
          onClick={() => setIsAvailableToday(!isAvailableToday)}
          className={`toggle-switch ${isAvailableToday ? 'active' : ''}`}
        >
          <div className="switch-thumb"></div>
        </button>
      </section>

      {/* Weekly Plan Management */}
      <section className="weekly-plan">
        <div className="section-header">
          <h3>Weekly Recurring Plan</h3>
          <span className="info-tag">Tap to toggle</span>
        </div>

        <div className="days-nav">
          {Object.keys(weeklySlots).map(day => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`day-btn ${activeDay === day ? 'active' : ''}`}
            >
              {day}
            </button>
          ))}
        </div>

        <div className="slots-grid glass">
          {allPossibleSlots.map(slot => (
            <motion.button
              key={slot}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleSlot(slot)}
              className={`slot-chip ${weeklySlots[activeDay].includes(slot) ? 'active' : ''}`}
            >
              {slot}
            </motion.button>
          ))}
        </div>
      </section>

      {/* Date Overrides */}
      <section className="date-overrides">
        <div className="section-header">
          <h3>Vacation & Date Overrides</h3>
        </div>
        <div className="override-list">
          {disabledDates.map(date => (
            <div key={date} className="override-item glass">
              <CalendarDays size={18} color="#ef4444" />
              <div className="override-info">
                <strong>{new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</strong>
                <span>All slots disabled</span>
              </div>
              <button onClick={() => setDisabledDates(disabledDates.filter(d => d !== date))} className="remove-btn">
                <XCircle size={18} />
              </button>
            </div>
          ))}
          <button className="add-override-btn glass">
            <Plus size={16} />
            <span>Add Specific Date</span>
          </button>
        </div>
      </section>

      <style jsx>{`
        .page-header { width: 100%; display: flex; flex-direction: column; align-items: center; text-align: center; margin-bottom: 28px; gap: 4px; }
        .quick-availability {
          padding: 20px;
          border-radius: var(--radius-lg);
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 28px;
          border: 1px solid var(--border-color);
          width: 100%;
          max-width: 440px;
          background: white;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.03);
        }
        .toggle-info { display: flex; align-items: center; gap: 16px; }
        .status-icon { width: 44px; height: 44px; border-radius: 14px; display: flex; align-items: center; justify-content: center; background: #fee2e2; color: #ef4444; border: 1px solid #fecaca; }
        .status-icon.active { background: #dcfce7; color: #10b981; border: 1px solid #bbf7d0; }
        .toggle-info h4 { margin: 0; font-size: 16px; font-weight: 700; color: var(--text-main); }
        .toggle-info p { margin: 0; font-size: 12px; color: var(--text-muted); font-weight: 500; }
        
        .toggle-switch { width: 48px; height: 26px; border-radius: 20px; background: #e2e8f0; position: relative; padding: 3px; transition: background 0.3s; cursor: pointer; border: none; }
        .toggle-switch.active { background: var(--primary); }
        .switch-thumb { width: 20px; height: 20px; border-radius: 50%; background: white; transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1); box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
        .toggle-switch.active .switch-thumb { transform: translateX(22px); }

        .weekly-plan { width: 100%; max-width: 500px; display: flex; flex-direction: column; align-items: center; }
        .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; width: 100%; }
        .section-header h3 { font-size: 17px; font-weight: 800; margin: 0; color: var(--text-main); }
        .info-tag { font-size: 11px; font-weight: 700; color: var(--primary); background: var(--primary-light); padding: 4px 10px; border-radius: 8px; border: 1px solid #dcfce7; }

        .days-nav { display: flex; gap: 10px; overflow-x: auto; padding: 4px 4px 12px; margin-bottom: 16px; width: 100%; justify-content: center; }
        .day-btn { padding: 10px 18px; border-radius: 14px; font-size: 14px; font-weight: 700; color: var(--text-muted); background: white; border: 1px solid var(--border-color); transition: all 0.2s; white-space: nowrap; }
        .day-btn.active { background: var(--primary); color: white; border-color: var(--primary); box-shadow: 0 4px 10px rgba(16, 185, 129, 0.2); }

        .slots-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; padding: 20px; border-radius: var(--radius-lg); width: 100%; background: white; border: 1px solid var(--border-color); }
        .slot-chip { padding: 14px; border-radius: 14px; border: 1px solid var(--border-color); background: #f8fafc; font-size: 14px; font-weight: 700; color: var(--text-main); text-align: center; cursor: pointer; transition: all 0.2s; }
        .slot-chip:hover { border-color: var(--primary); color: var(--primary); }
        .slot-chip.active { background: var(--primary-light); color: var(--primary); border-color: var(--primary); box-shadow: 0 2px 8px rgba(16, 185, 129, 0.1); }

        .date-overrides { margin-top: 32px; margin-bottom: 60px; width: 100%; max-width: 440px; display: flex; flex-direction: column; align-items: center; }
        .override-list { display: flex; flex-direction: column; gap: 12px; width: 100%; }
        .override-item { padding: 16px; border-radius: 18px; display: flex; align-items: center; gap: 16px; background: white; border: 1px solid var(--border-color); }
        .override-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
        .override-info strong { font-size: 15px; color: var(--text-main); }
        .override-info span { font-size: 12px; color: var(--text-muted); font-weight: 500; }
        .remove-btn { color: #94a3b8; background: none; border: none; padding: 4px; cursor: pointer; transition: color 0.2s; }
        .remove-btn:hover { color: #ef4444; }
        .add-override-btn { padding: 16px; border-radius: 18px; display: flex; align-items: center; justify-content: center; gap: 10px; font-size: 14px; font-weight: 700; color: var(--text-muted); border: 2px dashed var(--border-color); width: 100%; background: transparent; cursor: pointer; transition: all 0.2s; }
        .add-override-btn:hover { border-color: var(--primary); color: var(--primary); background: var(--primary-light); }
      `}</style>
    </div>
  );
};

export default Doctors;
