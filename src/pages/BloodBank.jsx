import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplet, Search, AlertCircle, CheckCircle, Phone, Mail, MapPin, Clock, X, TrendingUp, Users } from 'lucide-react';

// Stat Detail Modal Component
const StatDetailModal = ({ isOpen, onClose, type }) => {
  const totalUnitsData = [
    { type: 'A+', units: 45, percentage: 24, trend: '+5', donors: 12 },
    { type: 'O+', units: 52, percentage: 28, trend: '+3', donors: 15 },
    { type: 'B+', units: 38, percentage: 20, trend: '+2', donors: 10 },
    { type: 'AB+', units: 22, percentage: 12, trend: '0', donors: 6 },
    { type: 'A-', units: 12, percentage: 6, trend: '-2', donors: 4 },
    { type: 'B-', units: 8, percentage: 4, trend: '-1', donors: 3 },
    { type: 'O-', units: 6, percentage: 3, trend: '-3', donors: 2 },
    { type: 'AB-', units: 5, percentage: 3, trend: '-1', donors: 2 }
  ];

  const criticalData = [
    { type: 'O-', units: 6, needed: 14, lastDonation: '2 days ago', status: 'Urgent' },
    { type: 'AB-', units: 5, needed: 15, lastDonation: '3 days ago', status: 'Urgent' },
    { type: 'B-', units: 8, needed: 12, lastDonation: '1 day ago', status: 'Critical' }
  ];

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
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="detail-modal glass"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>{type === 'total' ? <><Droplet size={20} /> Total Units Breakdown</> : <><AlertCircle size={20} /> Critical Stock Alert</>}</h3>
              <button onClick={onClose} className="close-btn"><X size={20} /></button>
            </div>

            <div className="modal-content">
              {type === 'total' ? (
                <>
                  <div className="summary-stats">
                    <div className="sum-stat">
                      <span className="sum-label">Total Units</span>
                      <span className="sum-value">188</span>
                    </div>
                    <div className="sum-stat">
                      <span className="sum-label">Active Donors</span>
                      <span className="sum-value">54</span>
                    </div>
                    <div className="sum-stat">
                      <span className="sum-label">Weekly Growth</span>
                      <span className="sum-value" style={{ color: '#10b981' }}>+4%</span>
                    </div>
                  </div>

                  <h4 className="section-title">Blood Type Distribution</h4>
                  {totalUnitsData.map(item => (
                    <div key={item.type} className="type-breakdown">
                      <div className="type-header">
                        <span className="type-name">{item.type}</span>
                        <span className="type-units">{item.units} units</span>
                      </div>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{
                            width: `${item.percentage}%`,
                            background: item.percentage > 20 ? '#10b981' : item.percentage > 10 ? '#f59e0b' : '#ef4444'
                          }}
                        ></div>
                      </div>
                      <div className="type-meta">
                        <span className="trend" style={{ color: item.trend.startsWith('+') ? '#10b981' : '#ef4444' }}>
                          <TrendingUp size={12} /> {item.trend} this week
                        </span>
                        <span className="donors"><Users size={12} /> {item.donors} donors</span>
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <>
                  <div className="alert-banner">
                    <AlertCircle size={20} />
                    <p>These blood types need immediate restocking</p>
                  </div>

                  {criticalData.map(item => (
                    <div key={item.type} className="critical-item">
                      <div className="critical-header">
                        <div className="critical-type">
                          <Droplet size={18} fill="#ef4444" color="#ef4444" />
                          <span className="type-name">{item.type}</span>
                        </div>
                        <span className={`status-badge ${item.status.toLowerCase()}`}>{item.status}</span>
                      </div>
                      <div className="critical-details">
                        <div className="detail-item">
                          <span className="label">Current Stock:</span>
                          <span className="value" style={{ color: '#ef4444' }}>{item.units} units</span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Required:</span>
                          <span className="value">{item.needed} units</span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Last Donation:</span>
                          <span className="value">{item.lastDonation}</span>
                        </div>
                      </div>
                      <button className="restock-btn">
                        <Phone size={14} /> Contact Donors
                      </button>
                    </div>
                  ))}
                </>
              )}
            </div>

            <style jsx>{`
              .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.3); z-index: 2500; display: flex; align-items: flex-end; justify-content: center; backdrop-filter: blur(2px); }
              .detail-modal { width: 100%; max-width: 480px; max-height: 85vh; background: white; border-radius: 20px 20px 0 0; padding: 20px 20px 32px; box-shadow: 0 -10px 40px rgba(0,0,0,0.05); border: 1px solid var(--border-color); overflow-y: auto; }
              .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
              .modal-header h3 { margin: 0; font-size: 18px; font-weight: 800; color: var(--text-main); }
              .close-btn { background: #f1f5f9; padding: 10px; border-radius: 50%; color: #64748b; transition: all 0.2s; }
              .close-btn:hover { background: #e2e8f0; color: var(--text-main); }

              .summary-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 24px; }
              .sum-stat { background: #f8fafc; padding: 12px; border-radius: 12px; text-align: center; }
              .sum-label { display: block; font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 4px; }
              .sum-value { display: block; font-size: 20px; font-weight: 800; color: var(--text-main); }

              .section-title { font-size: 14px; font-weight: 700; margin: 0 0 16px; color: var(--text-main); }
              
              .type-breakdown { margin-bottom: 20px; }
              .type-header { display: flex; justify-content: space-between; margin-bottom: 8px; }
              .type-name { font-size: 15px; font-weight: 800; color: var(--text-main); }
              .type-units { font-size: 14px; font-weight: 700; color: var(--text-muted); }
              .progress-bar { height: 8px; background: #f1f5f9; border-radius: 10px; overflow: hidden; margin-bottom: 8px; }
              .progress-fill { height: 100%; transition: width 0.3s; border-radius: 10px; }
              .type-meta { display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; color: var(--text-muted); }
              .trend, .donors { display: flex; align-items: center; gap: 4px; }

              .alert-banner { background: #fef2f2; border: 1px solid #fecaca; border-radius: 12px; padding: 12px; display: flex; align-items: center; gap: 12px; margin-bottom: 20px; color: #991b1b; }
              .alert-banner p { margin: 0; font-size: 13px; font-weight: 600; }

              .critical-item { background: #fef2f2; border-radius: 16px; padding: 16px; margin-bottom: 16px; }
              .critical-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
              .critical-type { display: flex; align-items: center; gap: 8px; }
              .status-badge { font-size: 10px; font-weight: 800; padding: 4px 10px; border-radius: 8px; text-transform: uppercase; }
              .status-badge.urgent { background: #fee2e2; color: #991b1b; }
              .status-badge.critical { background: #fed7aa; color: #9a3412; }
              
              .critical-details { display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px; }
              .detail-item { display: flex; justify-content: space-between; font-size: 13px; }
              .detail-item .label { color: var(--text-muted); font-weight: 600; }
              .detail-item .value { font-weight: 700; color: var(--text-main); }

              .restock-btn { width: 100%; padding: 14px; background: #ef4444; color: white; border-radius: 12px; font-size: 13px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 8px; transition: all 0.2s; box-shadow: 0 4px 12px rgba(239, 68, 68, 0.15); border: none; cursor: pointer; }
              .restock-btn:hover { background: #dc2626; transform: translateY(-1px); }
            `}</style>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const BloodBank = () => {
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [modalType, setModalType] = useState(null);

  const bloodInventory = [
    {
      group: 'A+',
      units: 45,
      status: 'high',
      lastUpdated: '2 hours ago',
      requestsToday: 3,
      donors: 12
    },
    {
      group: 'A-',
      units: 12,
      status: 'low',
      lastUpdated: '1 hour ago',
      requestsToday: 5,
      donors: 4
    },
    {
      group: 'B+',
      units: 38,
      status: 'high',
      lastUpdated: '3 hours ago',
      requestsToday: 2,
      donors: 10
    },
    {
      group: 'B-',
      units: 8,
      status: 'critical',
      lastUpdated: '30 mins ago',
      requestsToday: 7,
      donors: 3
    },
    {
      group: 'O+',
      units: 52,
      status: 'high',
      lastUpdated: '1 hour ago',
      requestsToday: 4,
      donors: 15
    },
    {
      group: 'O-',
      units: 6,
      status: 'critical',
      lastUpdated: '45 mins ago',
      requestsToday: 8,
      donors: 2
    },
    {
      group: 'AB+',
      units: 22,
      status: 'moderate',
      lastUpdated: '2 hours ago',
      requestsToday: 1,
      donors: 6
    },
    {
      group: 'AB-',
      units: 5,
      status: 'critical',
      lastUpdated: '1 hour ago',
      requestsToday: 6,
      donors: 2
    },
  ];

  const bloodGroupIcon = {
    'A+': <Droplet size={18} fill="currentColor" />,
    'A-': <Droplet size={18} fill="currentColor" />,
    'B+': <Droplet size={18} fill="currentColor" />,
    'B-': <Droplet size={18} fill="currentColor" />,
    'O+': <Droplet size={18} fill="currentColor" />,
    'O-': <Droplet size={18} fill="currentColor" />,
    'AB+': <Droplet size={18} fill="currentColor" />,
    'AB-': <Droplet size={18} fill="currentColor" />,
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'high': return { bg: '#dcfce7', text: '#166534', border: '#86efac' };
      case 'moderate': return { bg: '#fef9c3', text: '#854d0e', border: '#fde047' };
      case 'low': return { bg: '#fed7aa', text: '#9a3412', border: '#fdba74' };
      case 'critical': return { bg: '#fee2e2', text: '#991b1b', border: '#fca5a5' };
      default: return { bg: '#f1f5f9', text: '#64748b', border: '#cbd5e1' };
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'high': return 'Available';
      case 'moderate': return 'Moderate';
      case 'low': return 'Low Stock';
      case 'critical': return 'Critical';
      default: return 'Unknown';
    }
  };

  const totalUnits = bloodInventory.reduce((sum, item) => sum + item.units, 0);
  const criticalCount = bloodInventory.filter(item => item.status === 'critical').length;

  return (
    <div className="page">
      <header className="page-header">
        <div className="header-icon">
          <Droplet size={32} fill="currentColor" />
        </div>
        <h1>Blood Bank</h1>
        <p className="subtitle">Real-time Blood Availability</p>
      </header>

      <div className="stats-overview">
        <div className="stat-card glass clickable" onClick={() => setModalType('total')}>
          <div className="stat-icon" style={{ background: '#dcfce7', color: '#166534' }}>
            <Droplet size={20} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Total Units</span>
            <span className="stat-value">{totalUnits}</span>
          </div>
        </div>
        <div className="stat-card glass clickable" onClick={() => setModalType('critical')}>
          <div className="stat-icon" style={{ background: '#fee2e2', color: '#991b1b' }}>
            <AlertCircle size={20} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Critical</span>
            <span className="stat-value">{criticalCount} Types</span>
          </div>
        </div>
      </div>

      <StatDetailModal
        isOpen={modalType !== null}
        onClose={() => setModalType(null)}
        type={modalType}
      />
      <div className="blood-grid">
        {bloodInventory.map((blood) => {
          const colors = getStatusColor(blood.status);
          const isSelected = selectedGroup === blood.group;

          return (
            <motion.div
              key={blood.group}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelectedGroup(isSelected ? null : blood.group)}
              className="blood-card glass"
              style={{
                borderColor: isSelected ? colors.border : 'transparent',
                borderWidth: '2px',
                borderStyle: 'solid'
              }}
            >
              <div className="blood-header">
                <div className="blood-type-badge" style={{ background: colors.bg, color: colors.text }}>
                  <Droplet size={18} fill="currentColor" />
                  <span>{blood.group}</span>
                </div>
                <span className="status-badge" style={{ background: colors.bg, color: colors.text }}>
                  {getStatusLabel(blood.status)}
                </span>
              </div>

              <div className="blood-units">
                <span className="unit-count">{blood.units}</span>
                <span className="unit-label">Units Available</span>
              </div>

              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="blood-details"
                  >
                    <div className="detail-row">
                      <Clock size={14} />
                      <span>Updated {blood.lastUpdated}</span>
                    </div>
                    <div className="detail-row">
                      <AlertCircle size={14} />
                      <span>{blood.requestsToday} requests today</span>
                    </div>
                    <div className="detail-row">
                      <CheckCircle size={14} />
                      <span>{blood.donors} active donors</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      <div className="emergency-contact glass">
        <h3>Emergency Blood Request</h3>
        <p>For urgent blood requirements, contact our blood bank team</p>
        <div className="contact-buttons">
          <button className="contact-btn call">
            <Phone size={18} />
            <span>Call Blood Bank</span>
          </button>
          <button className="contact-btn email">
            <Mail size={18} />
            <span>Email Request</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .page-header {
          width: 100%;
          display: flex;
          flex-direction: column;
          margin-bottom: 20px;
          gap: 4px;
          max-width: 500px;
        }

        .header-icon {
          width: 64px;
          height: 64px;
          border-radius: 20px;
          background: #ef4444;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 16px rgba(239, 68, 68, 0.15);
          margin-bottom: 12px;
          border: 2px solid white;
        }

        .subtitle {
          font-size: 14px;
          color: var(--text-muted);
          font-weight: 600;
        }

        .stats-overview {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          width: 100%;
          max-width: 500px;
          margin-bottom: 30px;
        }

        .stat-card {
          padding: 14px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background: white;
          border: 1px solid var(--border-color);
          box-shadow: 0 2px 4px -1px rgb(0 0 0 / 0.05);
        }

        .stat-card.clickable {
          cursor: pointer;
        }

        .stat-card.clickable:hover {
          transform: translateY(-4px);
          border-color: var(--primary);
          box-shadow: 0 12px 20px rgba(0,0,0,0.05);
        }

        .stat-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .stat-label {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .stat-value {
          font-size: 20px;
          font-weight: 800;
          color: var(--text-main);
        }

        .blood-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          width: 100%;
          max-width: 500px;
          margin-bottom: 30px;
        }

        .blood-card {
          padding: 16px;
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background: white;
          border: 1px solid var(--border-color);
          box-shadow: 0 2px 4px -1px rgb(0 0 0 / 0.03);
        }

        .blood-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.05);
        }

        .blood-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
          gap: 8px;
        }

        .blood-type-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 800;
        }

        .status-badge {
          font-size: 9px;
          font-weight: 800;
          padding: 4px 8px;
          border-radius: 6px;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .blood-units {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin-bottom: 12px;
        }

        .unit-count {
          font-size: 24px;
          font-weight: 800;
          color: var(--text-main);
          line-height: 1;
        }

        .unit-label {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-muted);
        }

        .blood-details {
          border-top: 1px solid var(--border-color);
          padding-top: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          overflow: hidden;
        }

        .detail-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: var(--text-muted);
          font-weight: 600;
        }

        .emergency-contact {
          width: 100%;
          max-width: 500px;
          padding: 24px;
          border-radius: 20px;
          text-align: center;
        }

        .emergency-contact h3 {
          font-size: 18px;
          margin: 0 0 8px 0;
          color: var(--text-main);
        }

        .emergency-contact p {
          font-size: 13px;
          color: var(--text-muted);
          margin: 0 0 20px 0;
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
          border-radius: 14px;
          font-size: 13px;
          font-weight: 700;
          transition: all 0.2s;
        }

        .contact-btn.call {
          background: #ef4444;
          color: white;
          box-shadow: 0 4px 12px rgba(239, 68, 68, 0.15);
          border: none;
          cursor: pointer;
        }

        .contact-btn.call:hover {
          transform: translateY(-2px);
          background: #dc2626;
          box-shadow: 0 6px 16px rgba(239, 68, 68, 0.2);
        }

        .contact-btn.email {
          background: #6366f1;
          color: white;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.15);
          border: none;
          cursor: pointer;
        }

        .contact-btn.email:hover {
          transform: translateY(-2px);
          background: #4f46e5;
          box-shadow: 0 6px 16px rgba(99, 102, 241, 0.2);
        }

        @media (max-width: 400px) {
          .blood-grid {
            grid-template-columns: 1fr;
          }

          .stats-overview {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default BloodBank;
