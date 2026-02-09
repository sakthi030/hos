import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, ArrowUpRight, ArrowDownLeft, X, Receipt, User, CreditCard, Smartphone, Coins, Clock, Banknote, AlertCircle, Trophy, Stethoscope, Activity, Pill, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AnimatePresence } from 'framer-motion';

const TransactionItem = ({ data, onClick }) => (
    <motion.div
        whileTap={{ scale: 0.98 }}
        onClick={() => onClick(data)}
        className="transaction-item clickable"
    >
        <div className={`icon-box ${data.type === 'payment' ? 'in' : 'out'}`}>
            {data.type === 'payment' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
        </div>
        <div className="trans-info">
            <p className="trans-name">{data.label}</p>
            <p className="trans-date">{data.date}</p>
        </div>
        <div className="trans-amount">
            <p className={`amount ${data.type === 'payment' ? 'pos' : 'neg'}`}>
                {data.type === 'payment' ? '+' : '-'}₹{data.amount}
            </p>
            <p className="trans-status">{data.status}</p>
        </div>
        <style jsx>{`
      .transaction-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 0;
        border-bottom: 1px solid var(--border-color);
        cursor: pointer;
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .transaction-item:hover { transform: translateX(8px); }
27:
      .icon-box {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid transparent;
      }
      .icon-box.in { background: #dcfce7; color: #166534; border-color: #bbf7d0; }
      .icon-box.out { background: #fee2e2; color: #991b1b; border-color: #fecaca; }
29:
      .trans-info { flex: 1; }
      .trans-name { font-weight: 700; font-size: 15px; margin: 0; color: var(--text-main); }
      .trans-date { font-size: 12px; color: var(--text-muted); margin: 2px 0 0; font-weight: 500; }
31:
      .trans-amount { text-align: right; }
      .amount { font-weight: 800; font-size: 16px; margin: 0; }
      .amount.pos { color: var(--primary); }
      .amount.neg { color: #ef4444; }
      .trans-status { font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-top: 2px; }
    `}</style>
    </motion.div>
);

// --- Smart Financial Insights Components ---

const CollectionSnapshot = ({ label, amount, trend, icon: Icon, color, onClick }) => (
    <motion.div
        whileHover={{ y: -4, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="snapshot-card glass"
        onClick={onClick}
    >
        <div className="snapshot-header">
            <div className="icon-wrapper" style={{ backgroundColor: `${color}15`, color: color }}>
                <Icon size={20} />
            </div>
            {trend && (
                <span className={`trend-pill ${trend > 0 ? 'pos' : 'neg'}`}>
                    {trend > 0 ? '+' : ''}{trend}%
                </span>
            )}
        </div>
        <div className="snapshot-body">
            <span className="label">{label}</span>
            <h3 className="amount">₹{amount}</h3>
        </div>
        <style jsx>{`
            .snapshot-card {
                padding: 16px;
                border-radius: 16px;
                background: white;
                border: 1px solid var(--border-color);
                cursor: pointer;
                flex: 1;
                min-width: 140px;
                box-shadow: 0 2px 4px -1px rgb(0 0 0 / 0.05);
            }
            .snapshot-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
            .icon-wrapper { width: 40px; height: 40px; border-radius: 12px; display: flex; align-items: center; justify-content: center; }
            .trend-pill { font-size: 10px; font-weight: 800; padding: 4px 8px; border-radius: 20px; }
            .trend-pill.pos { background: #dcfce7; color: #166534; }
            .trend-pill.neg { background: #fee2e2; color: #991b1b; }
            .label { font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; }
            .amount { font-size: 20px; font-weight: 800; color: var(--text-main); margin: 2px 0 0; }
        `}</style>
    </motion.div>
);

const DailySnapshotDetailModal = ({ isOpen, onClose }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay">
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="detail-modal glass"
                    >
                        <div className="modal-header">
                            <h3>Daily Collection Details</h3>
                            <button onClick={onClose} className="close-btn"><X size={20} /></button>
                        </div>

                        <div className="summary-cards">
                            <div className="s-card online">
                                <span>Online (UPI/Card)</span>
                                <h4>₹8,200</h4>
                            </div>
                            <div className="s-card cash">
                                <span>Cash</span>
                                <h4>₹4,300</h4>
                            </div>
                        </div>

                        <div className="section-block">
                            <h4><AlertCircle size={14} /> Refunds Processed (3)</h4>
                            <div className="list-row">
                                <span>Amit Singh (Card)</span>
                                <span className="neg">-₹150</span>
                            </div>
                            <div className="list-row">
                                <span>Double Charge (UPI)</span>
                                <span className="neg">-₹200</span>
                            </div>
                            <div className="list-row">
                                <span>Booking Cancelled</span>
                                <span className="neg">-₹100</span>
                            </div>
                        </div>

                        <div className="section-block">
                            <h4><Clock size={14} /> Pending Payment (5)</h4>
                            <div className="list-row">
                                <span>Post-Op Meds</span>
                                <span className="warn">₹1,200</span>
                            </div>
                            <div className="list-row">
                                <span>Lab Tests</span>
                                <span className="warn">₹900</span>
                            </div>
                        </div>

                        <style jsx>{`
                            .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.3); z-index: 20000; display: flex; align-items: flex-end; justify-content: center; backdrop-filter: blur(2px); }
                            .detail-modal { width: 100%; max-width: 480px; background: white; border-radius: 20px 20px 0 0; padding: 20px 20px 32px; box-shadow: 0 -10px 40px rgba(0,0,0,0.05); border: 1px solid var(--border-color); }
                            .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
                            .close-btn { background: #f1f5f9; padding: 10px; border-radius: 50%; color: #64748b; border: none; cursor: pointer; transition: all 0.2s; }
                            .close-btn:hover { background: #e2e8f0; color: var(--text-main); }
                            
                            .summary-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; }
                            .s-card { padding: 18px; border-radius: 18px; display: flex; flex-direction: column; gap: 6px; border: 1px solid transparent; }
                            .s-card.online { background: #eff6ff; color: #1e40af; border-color: #dbeafe; }
                            .s-card.cash { background: #f0fdf4; color: #166534; border-color: #dcfce7; }
                            .s-card span { font-size: 10px; font-weight: 700; text-transform: uppercase; opacity: 0.8; letter-spacing: 0.5px; }
                            .s-card h4 { margin: 0; font-size: 18px; font-weight: 800; }

                            .section-block { margin-bottom: 24px; }
                            .section-block h4 { font-size: 12px; font-weight: 800; color: var(--text-muted); margin: 0 0 16px; text-transform: uppercase; letter-spacing: 0.5px; display: flex; align-items: center; gap: 8px; }
                            .list-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; font-weight: 600; color: var(--text-main); }
                            .neg { color: #ef4444; }
                            .warn { color: #f59e0b; }
                        `}</style>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

const TopPayersWidget = () => {
    const payers = [
        { name: 'Rajesh Kumar', amount: '₹4,500', type: 'Root Canal' },
        { name: 'Priya Sharma', amount: '₹3,200', type: 'Consultation' },
        { name: 'Amit Patel', amount: '₹2,800', type: 'Extraction' },
        { name: 'Sita Verma', amount: '₹1,500', type: 'Cleaning' },
    ];

    return (
        <div className="analytics-card glass">
            <div className="card-header">
                <h3><Trophy size={16} /> Top Payers</h3>
                <button className="view-btn">View All</button>
            </div>
            <div className="payers-scroll">
                {payers.map((p, i) => (
                    <div key={i} className="payer-card">
                        <div className="payer-rank">#{i + 1}</div>
                        <div className="payer-info">
                            <h4>{p.name}</h4>
                            <span>{p.type}</span>
                        </div>
                        <div className="payer-amount">{p.amount}</div>
                    </div>
                ))}
            </div>
            <style jsx>{`
                .analytics-card { padding: 24px; border-radius: var(--radius-lg); margin-bottom: 24px; width: 100%; max-width: 500px; background: white; border: 1px solid var(--border-color); box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.03); }
                .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; }
                .card-header h3 { margin: 0; font-size: 16px; font-weight: 800; color: var(--text-main); display: flex; align-items: center; gap: 8px; }
                .view-btn { background: none; border: none; font-size: 12px; font-weight: 700; color: var(--primary); cursor: pointer; text-transform: uppercase; letter-spacing: 0.5px; }
                
                .payers-scroll { display: flex; gap: 12px; overflow-x: auto; padding-bottom: 12px; }
                .payer-card { min-width: 150px; padding: 16px; background: #f8fafc; border-radius: 16px; border: 1px solid #f1f5f9; display: flex; flex-direction: column; gap: 10px; position: relative; transition: all 0.2s; }
                .payer-card:hover { border-color: var(--primary); transform: translateY(-2px); }
                .payer-rank { position: absolute; top: 12px; right: 12px; font-size: 11px; font-weight: 800; color: var(--text-muted); opacity: 0.4; }
                .payer-info h4 { margin: 0; font-size: 14px; font-weight: 800; color: var(--text-main); }
                .payer-info span { font-size: 11px; font-weight: 600; color: var(--text-muted); }
                .payer-amount { font-size: 16px; font-weight: 800; color: var(--primary); }
            `}</style>
        </div>
    );
};

const DoctorRevenueWidget = () => {
    const doctors = [
        { name: 'Dr. Sarah', percent: 45, amount: '₹5.6k' },
        { name: 'Dr. James', percent: 30, amount: '₹3.8k' },
        { name: 'Dr. Emily', percent: 25, amount: '₹3.1k' },
    ];

    return (
        <div className="analytics-card glass">
            <div className="card-header">
                <h3><Stethoscope size={16} /> Doctor Contribution</h3>
            </div>
            <div className="revenue-list">
                {doctors.map((d, i) => (
                    <div key={i} className="rev-item">
                        <div className="rev-info">
                            <span className="d-name">{d.name}</span>
                            <span className="d-amt">{d.amount}</span>
                        </div>
                        <div className="rev-track">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${d.percent}%` }}
                                transition={{ duration: 0.8, delay: i * 0.1 }}
                                className="rev-bar"
                            />
                        </div>
                    </div>
                ))}
            </div>
            <style jsx>{`
                .revenue-list { display: flex; flex-direction: column; gap: 16px; }
                .rev-item { display: flex; flex-direction: column; gap: 8px; }
                .rev-info { display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; color: var(--text-main); }
                .d-amt { color: var(--text-muted); font-weight: 600; }
                .rev-track { height: 8px; background: #f1f5f9; border-radius: 4px; overflow: hidden; border: 1px solid #f1f5f9; }
                .rev-bar { height: 100%; background: var(--primary); border-radius: 4px; opacity: 0.9; }
            `}</style>
        </div>
    );
};

const RevenueTrends = () => {
    // Mock data for 7 days
    const data = [4000, 3000, 5500, 4500, 6000, 3500, 7000];
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const maxVal = Math.max(...data);

    return (
        <div className="insight-card glass">
            <div className="card-header">
                <h3>Revenue Trends</h3>
                <span className="trend-badge">+12.5% <ArrowUpRight size={12} /></span>
            </div>
            <div className="chart-container">
                <div className="chart-bars">
                    {data.map((val, i) => (
                        <div key={i} className="bar-group">
                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${(val / maxVal) * 100}%` }}
                                transition={{ duration: 0.8, delay: i * 0.1 }}
                                className="bar"
                            >
                                <div className="tooltip">₹{val}</div>
                            </motion.div>
                            <span className="label">{labels[i]}</span>
                        </div>
                    ))}
                </div>
            </div>
            <style jsx>{`
                .insight-card { padding: 24px; border-radius: var(--radius-lg); margin-bottom: 24px; width: 100%; max-width: 500px; overflow: visible; background: white; border: 1px solid var(--border-color); box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.03); }
                .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
                .card-header h3 { margin: 0; font-size: 16px; font-weight: 800; color: var(--text-main); }
                .trend-badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 8px; font-size: 11px; font-weight: 700; display: flex; align-items: center; gap: 4px; border: 1px solid #bbf7d0; }
                
                .chart-container { height: 160px; width: 100%; display: flex; align-items: flex-end; }
                .chart-bars { display: flex; justify-content: space-between; align-items: flex-end; width: 100%; height: 100%; padding-top: 20px; gap: 8px; }
                .bar-group { display: flex; flex-direction: column; align-items: center; gap: 10px; flex: 1; height: 100%; justify-content: flex-end; }
                .bar { width: 16px; background: var(--primary); border-radius: 4px; position: relative; cursor: pointer; opacity: 0.8; transition: all 0.2s; }
                .bar:hover { opacity: 1; transform: scaleY(1.05); }
                .bar:hover .tooltip { opacity: 1; transform: translateX(-50%) translateY(-8px); }
                .label { font-size: 11px; color: var(--text-muted); font-weight: 700; text-transform: uppercase; letter-spacing: 0.3px; }
                
                .tooltip { position: absolute; bottom: 100%; left: 50%; transform: translateX(-50%); background: var(--text-main); color: white; padding: 6px 10px; border-radius: 8px; font-size: 11px; font-weight: 700; white-space: nowrap; opacity: 0; pointer-events: none; transition: all 0.2s; z-index: 10; margin-bottom: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); }
                .tooltip::after { content: ''; position: absolute; top: 100%; left: 50%; transform: translateX(-50%); border: 5px solid transparent; border-top-color: var(--text-main); }
            `}</style>
        </div>
    );
};

const BranchBreakdown = () => {
    return (
        <div className="insight-card glass">
            <div className="card-header">
                <h3>Branch Performance</h3>
            </div>
            <div className="branch-row">
                <div className="branch-info">
                    <span className="b-name">Anna Nagar</span>
                    <span className="b-val">₹1.2L</span>
                </div>
                <div className="b-progress">
                    <motion.div initial={{ width: 0 }} animate={{ width: '65%' }} transition={{ duration: 1 }} className="b-fill anna" />
                </div>
            </div>
            <div className="branch-row">
                <div className="branch-info">
                    <span className="b-name">Velachery</span>
                    <span className="b-val">₹85K</span>
                </div>
                <div className="b-progress">
                    <motion.div initial={{ width: 0 }} animate={{ width: '45%' }} transition={{ duration: 1, delay: 0.2 }} className="b-fill vel" />
                </div>
            </div>
            <style jsx>{`
                .branch-row { margin-bottom: 20px; }
                .branch-row:last-child { margin-bottom: 0; }
                .branch-info { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 14px; font-weight: 700; color: var(--text-main); }
                .b-val { color: var(--text-muted); font-weight: 600; }
                .b-progress { height: 8px; background: #f1f5f9; border-radius: 4px; overflow: hidden; border: 1px solid #f1f5f9; }
                .b-fill { height: 100%; border-radius: 4px; opacity: 0.9; }
                .b-fill.anna { background: var(--secondary); }
                .b-fill.vel { background: #f59e0b; }
            `}</style>
        </div>
    );
};

const TopServices = () => {
    const services = [
        { name: 'Dental Care', icon: <Activity size={18} />, amount: '₹15K', percent: 40 },
        { name: 'Pharmacy', icon: <Pill size={18} />, amount: '₹12K', percent: 30 },
        { name: 'Physiotherapy', icon: <UserRound size={18} />, amount: '₹8K', percent: 20 },
    ];

    return (
        <div className="insight-card glass">
            <div className="card-header">
                <h3>Top Services</h3>
            </div>
            <div className="services-list">
                {services.map((s, i) => (
                    <div key={i} className="service-item">
                        <div className="s-emoji">{s.icon}</div>
                        <div className="s-details">
                            <div className="s-top">
                                <span className="s-name">{s.name}</span>
                                <span className="s-amt">{s.amount}</span>
                            </div>
                            <div className="s-track">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${s.percent}%` }}
                                    transition={{ duration: 1, delay: i * 0.2 }}
                                    className="s-bar"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <style jsx>{`
                .service-item { display: flex; align-items: center; gap: 16px; margin-bottom: 16px; }
                .service-item:last-child { margin-bottom: 0; }
                .s-emoji { width: 44px; height: 44px; background: var(--primary-light); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--primary); border: 1px solid #dcfce7; }
                .s-details { flex: 1; }
                .s-top { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 14px; font-weight: 700; color: var(--text-main); }
                .s-amt { font-weight: 800; color: var(--primary); }
                .s-track { height: 8px; background: #f1f5f9; border-radius: 4px; overflow: hidden; border: 1px solid #f1f5f9; }
                .s-bar { height: 100%; background: var(--primary); border-radius: 4px; opacity: 0.8; }
            `}</style>
        </div>
    );
};

const TransactionDetailModal = ({ isOpen, onClose, transaction }) => {
    if (!transaction) return null;

    const getIcon = (method) => {
        switch (method) {
            case 'UPI': return <Smartphone size={16} />;
            case 'Card': return <CreditCard size={16} />;
            default: return <Coins size={16} />;
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay">
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="detail-modal glass"
                    >
                        <div className="modal-header">
                            <h3>Transaction Details</h3>
                            <button onClick={onClose} className="close-btn"><X size={20} /></button>
                        </div>

                        <div className="receipt-banner">
                            <div className="receipt-icon"><Receipt size={24} /></div>
                            <div className="receipt-main">
                                <p className="id">REF: {transaction.id}</p>
                                <h4 className={transaction.type === 'payment' ? 'pos' : 'neg'}>
                                    {transaction.type === 'payment' ? '+' : '-'} ₹{transaction.amount}
                                </h4>
                            </div>
                            <span className={`status-tag ${transaction.status.toLowerCase()}`}>{transaction.status}</span>
                        </div>

                        <div className="detail-grid">
                            <div className="detail-block">
                                <div className="label"><User size={14} /> Patient</div>
                                <div className="value">{transaction.patient}</div>
                            </div>
                            <div className="detail-block">
                                <div className="label"><Clock size={14} /> Date & Time</div>
                                <div className="value">{transaction.date} • {transaction.time || '10:30 AM'}</div>
                            </div>
                        </div>

                        <div className="breakdown-box">
                            <p className="box-title">Billing Breakdown</p>
                            {transaction.breakdown ? transaction.breakdown.map((item, i) => (
                                <div key={i} className="breakdown-row">
                                    <span>{item.desc}</span>
                                    <strong>₹{item.price}</strong>
                                </div>
                            )) : (
                                <div className="breakdown-row">
                                    <span>General Consultation</span>
                                    <strong>₹{transaction.amount}</strong>
                                </div>
                            )}
                            <div className="total-row">
                                <span>Total Amount</span>
                                <strong style={{ color: 'var(--primary)', fontSize: '18px' }}>₹{transaction.amount}</strong>
                            </div>
                        </div>

                        <div className="payment-method-footer">
                            <div className="method-pill">
                                {getIcon(transaction.method)}
                                <span>Paid via {transaction.method || 'Cash'}</span>
                            </div>
                        </div>
                    </motion.div>

                    <style jsx>{`
                        .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.3); z-index: 20000; display: flex; align-items: flex-end; justify-content: center; backdrop-filter: blur(4px); }
                        .detail-modal { width: 100%; max-width: 500px; background: white; border-radius: 24px 24px 0 0; padding: 24px 24px 40px; box-shadow: 0 -10px 40px rgba(0,0,0,0.05); border: 1px solid var(--border-color); }
                        .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
                        .close-btn { background: #f1f5f9; padding: 10px; border-radius: 50%; color: #64748b; border: none; cursor: pointer; transition: all 0.2s; }
                        .close-btn:hover { background: #e2e8f0; color: var(--text-main); }
                        
                        .receipt-banner { background: #f8fafc; padding: 24px; border-radius: 20px; display: flex; align-items: center; gap: 20px; margin-bottom: 30px; position: relative; border: 1px solid #f1f5f9; }
                        .receipt-icon { width: 56px; height: 56px; border-radius: 16px; background: white; display: flex; align-items: center; justify-content: center; color: var(--primary); box-shadow: 0 4px 12px rgba(0,0,0,0.03); border: 1px solid #f1f5f9; }
                        .receipt-main .id { font-size: 12px; font-weight: 800; color: var(--text-muted); text-transform: uppercase; margin: 0; letter-spacing: 0.5px; }
                        .receipt-main h4 { font-size: 28px; font-weight: 800; margin: 4px 0 0; }
                        .receipt-main h4.pos { color: var(--primary); }
                        .receipt-main h4.neg { color: #ef4444; }
                        .status-tag { position: absolute; top: 24px; right: 24px; font-size: 11px; font-weight: 800; padding: 5px 12px; border-radius: 8px; text-transform: uppercase; letter-spacing: 0.5px; }
                        .status-tag.completed { background: #dcfce7; color: #166534; border: 1px solid #bbf7d0; }
                        .status-tag.processed { background: #fee2e2; color: #991b1b; border: 1px solid #fecaca; }

                        .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
                        .detail-block .label { display: flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 800; color: var(--text-muted); text-transform: uppercase; margin-bottom: 8px; letter-spacing: 0.5px; }
                        .detail-block .value { font-size: 16px; font-weight: 800; color: var(--text-main); }

                        .breakdown-box { background: white; border: 1px solid var(--border-color); border-radius: 20px; padding: 24px; margin-bottom: 30px; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.02); }
                        .box-title { font-size: 14px; font-weight: 800; margin-bottom: 20px; border-bottom: 1px solid #f1f5f9; padding-bottom: 14px; color: var(--text-main); text-transform: uppercase; letter-spacing: 0.5px; }
                        .breakdown-row { display: flex; justify-content: space-between; margin-bottom: 14px; font-size: 15px; font-weight: 600; }
                        .breakdown-row span { color: var(--text-muted); }
                        .total-row { display: flex; justify-content: space-between; margin-top: 18px; padding-top: 18px; border-top: 1px dashed #e2e8f0; }

                        .payment-method-footer { display: flex; justify-content: center; padding-bottom: 10px; }
                        .method-pill { display: flex; align-items: center; gap: 10px; background: var(--primary-light); color: var(--primary); padding: 10px 20px; border-radius: 14px; font-size: 14px; font-weight: 700; border: 1px solid #dcfce7; }
                    `}</style>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

const RevenueDetailsModal = ({ isOpen, onClose, revenue }) => {
    const breakdown = [
        { desc: 'Consultation Fees', amount: '18,400', icon: <User size={18} />, color: '#3b82f6' },
        { desc: 'Laboratory Tests', amount: '12,250', icon: <Smartphone size={18} />, color: '#10b981' },
        { desc: 'Pharmacy Sales', amount: '8,630', icon: <Coins size={18} />, color: '#f59e0b' },
        { desc: 'Emergency Unit', amount: '6,000', icon: <Clock size={18} />, color: '#ef4444' }
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay">
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="detail-modal glass"
                    >
                        <div className="modal-header">
                            <h3>Revenue Breakdown</h3>
                            <button onClick={onClose} className="close-btn"><X size={20} /></button>
                        </div>

                        <div className="revenue-summary-banner">
                            <div className="revenue-icon-large"><Wallet size={32} /></div>
                            <div className="revenue-main-text">
                                <p className="label">Total Generated Revenue</p>
                                <h4>₹{revenue.toLocaleString()}</h4>
                            </div>
                        </div>

                        <div className="breakdown-list">
                            {breakdown.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="breakdown-item"
                                >
                                    <div className="item-icon" style={{ backgroundColor: `${item.color}15`, color: item.color }}>
                                        {item.icon}
                                    </div>
                                    <div className="item-details">
                                        <p className="item-name">{item.desc}</p>
                                        <div className="progress-bar-container">
                                            <div className="progress-bar" style={{ width: '70%', backgroundColor: item.color }}></div>
                                        </div>
                                    </div>
                                    <div className="item-value">
                                        <strong>₹{item.amount}</strong>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="modal-info-footer">
                            <p>Data reflects the current fiscal month performance</p>
                        </div>
                    </motion.div>

                    <style jsx>{`
                        .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.3); z-index: 20000; display: flex; align-items: flex-end; justify-content: center; backdrop-filter: blur(4px); }
                        .detail-modal { width: 100%; max-width: 500px; background: white; border-radius: 24px 24px 0 0; padding: 24px 24px 40px; box-shadow: 0 -10px 40px rgba(0,0,0,0.05); border: 1px solid var(--border-color); }
                        .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
                        .modal-header h3 { font-size: 18px; font-weight: 800; color: var(--text-main); }
                        .close-btn { background: #f1f5f9; padding: 10px; border-radius: 50%; color: #64748b; border: none; cursor: pointer; transition: all 0.2s; }
                        .close-btn:hover { background: #e2e8f0; color: var(--text-main); }
                        
                        .revenue-summary-banner { background: #f8fafc; padding: 24px; border-radius: 24px; display: flex; align-items: center; gap: 20px; margin-bottom: 30px; border: 1px solid var(--border-color); }
                        .revenue-icon-large { width: 64px; height: 64px; border-radius: 18px; background: white; display: flex; align-items: center; justify-content: center; color: var(--primary); box-shadow: 0 4px 12px rgba(0,0,0,0.03); border: 1px solid #f1f5f9; }
                        .revenue-main-text .label { font-size: 12px; font-weight: 800; color: var(--text-muted); text-transform: uppercase; margin: 0; letter-spacing: 0.5px; }
                        .revenue-main-text h4 { font-size: 32px; font-weight: 800; color: var(--text-main); margin: 4px 0 0; letter-spacing: -1px; }

                        .breakdown-list { display: flex; flex-direction: column; gap: 20px; margin-bottom: 30px; }
                        .breakdown-item { display: flex; align-items: center; gap: 16px; padding: 4px 0; }
                        .item-icon { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; border: 1px solid transparent; }
                        .item-details { flex: 1; }
                        .item-name { font-size: 15px; font-weight: 800; color: var(--text-main); margin: 0 0 8px; }
                        .progress-bar-container { height: 8px; background: #f1f5f9; border-radius: 4px; overflow: hidden; width: 100%; border: 1px solid #f1f5f9; }
                        .progress-bar { height: 100%; border-radius: 4px; }
                        .item-value { text-align: right; }
                        .item-value strong { font-size: 16px; font-weight: 800; color: var(--text-main); }

                        .modal-info-footer { text-align: center; border-top: 1px solid #f1f5f9; padding-top: 24px; }
                        .modal-info-footer p { font-size: 12px; color: var(--text-muted); font-weight: 600; margin: 0; }
                    `}</style>
                </motion.div>
            )}
        </AnimatePresence>
    );
};


const TransactionHistoryModal = ({ isOpen, onClose, transactions, onTransactionClick }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay">
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="history-modal glass"
                    >
                        <div className="modal-header">
                            <h3>Transaction History</h3>
                            <button onClick={onClose} className="close-btn"><X size={20} /></button>
                        </div>

                        <div className="search-bar-mini">
                            <Activity size={16} opacity={0.5} />
                            <input type="text" placeholder="Search transactions..." disabled />
                        </div>

                        <div className="history-list">
                            {transactions.map(t => (
                                <TransactionItem
                                    key={t.id}
                                    data={t}
                                    onClick={() => {
                                        onTransactionClick(t);
                                    }}
                                />
                            ))}
                        </div>

                        <style jsx>{`
                            .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.3); z-index: 20000; display: flex; align-items: flex-end; justify-content: center; backdrop-filter: blur(2px); }
                            .history-modal { width: 100%; max-width: 480px; background: white; border-radius: 20px 20px 0 0; padding: 20px 20px 32px; box-shadow: 0 -10px 40px rgba(0,0,0,0.05); border: 1px solid var(--border-color); height: 80vh; display: flex; flex-direction: column; }
                            .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
                            .modal-header h3 { font-size: 18px; font-weight: 800; color: var(--text-main); margin: 0; }
                            .close-btn { background: #f1f5f9; padding: 10px; border-radius: 50%; color: #64748b; border: none; cursor: pointer; transition: all 0.2s; }
                            .close-btn:hover { background: #e2e8f0; color: var(--text-main); }
                            
                            .search-bar-mini { display: flex; align-items: center; gap: 10px; padding: 12px 16px; background: #f8fafc; border-radius: 12px; margin-bottom: 20px; border: 1px solid var(--border-color); }
                            .search-bar-mini input { border: none; background: none; font-size: 14px; font-weight: 600; width: 100%; color: var(--text-main); outline: none; }
                            
                            .history-list { flex: 1; overflow-y: auto; padding-right: 4px; }
                            .history-list::-webkit-scrollbar { width: 4px; }
                            .history-list::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
                        `}</style>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

const Payments = () => {
    const { revenue } = useAuth();
    const [activeBranch, setActiveBranch] = React.useState('All');
    const [selectedTrans, setSelectedTrans] = React.useState(null);
    const [isRevenueModalOpen, setIsRevenueModalOpen] = React.useState(false);
    const [isSnapshotModalOpen, setIsSnapshotModalOpen] = React.useState(false);
    const [isHistoryOpen, setIsHistoryOpen] = React.useState(false);

    const branches = [
        { name: 'Anna Nagar', daily: 12500, monthly: 45280, dailyTrend: 8.5, monthlyTrend: 12.4 },
        { name: 'Velachery', daily: 8200, monthly: 32450, dailyTrend: 5.2, monthlyTrend: 10.8 }
    ];

    const getFinancials = () => {
        if (activeBranch === 'All') {
            return {
                daily: branches.reduce((acc, b) => acc + b.daily, 0),
                monthly: branches.reduce((acc, b) => acc + b.monthly, 0),
                dailyTrend: 7.2,
                monthlyTrend: 11.5
            };
        }
        const b = branches.find(b => b.name === activeBranch);
        return {
            daily: b.daily,
            monthly: b.monthly,
            dailyTrend: b.dailyTrend,
            monthlyTrend: b.monthlyTrend
        };
    };

    const currentFinancials = getFinancials();

    const transactions = [
        {
            id: 'TXN-8842',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '1,200',
            date: 'Oct 12, 2023',
            time: '09:45 AM',
            status: 'Completed',
            patient: 'Rahul Sharma',
            method: 'UPI',
            breakdown: [
                { desc: 'Consultation Fee', price: '500' },
                { desc: 'Pharmacy Bill', price: '700' }
            ]
        },
        {
            id: 'TXN-8841',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '850',
            date: 'Oct 11, 2023',
            time: '11:20 AM',
            status: 'Completed',
            patient: 'Priya Mani',
            method: 'Cash',
            breakdown: [
                { desc: 'Follow-up Charge', price: '300' },
                { desc: 'Lab Tests (CBC)', price: '550' }
            ]
        },
        {
            id: 'RFD-1209',
            type: 'refund',
            label: 'Refund Processed',
            amount: '150',
            date: 'Oct 10, 2023',
            time: '04:10 PM',
            status: 'Processed',
            patient: 'Amit Singh',
            method: 'Card'
        },
        {
            id: 'TXN-8840',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '2,100',
            date: 'Oct 09, 2023',
            time: '02:30 PM',
            status: 'Completed',
            patient: 'Vikram Singh',
            method: 'UPI',
            breakdown: [
                { desc: 'Full Checkup', price: '1,500' },
                { desc: 'X-Ray Chest', price: '600' }
            ]
        },
        {
            id: 'TXN-8839',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '450',
            date: 'Oct 08, 2023',
            time: '10:15 AM',
            status: 'Completed',
            patient: 'Sita Verma',
            method: 'Cash'
        },
        {
            id: 'TXN-8838',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '3,200',
            date: 'Oct 07, 2023',
            time: '03:15 PM',
            status: 'Completed',
            patient: 'Anil Kumble',
            method: 'Card'
        },
        {
            id: 'TXN-8837',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '1,500',
            date: 'Oct 06, 2023',
            time: '09:00 AM',
            status: 'Completed',
            patient: 'Deepa Patel',
            method: 'UPI'
        },
        {
            id: 'RFD-1208',
            type: 'refund',
            label: 'Refund Processed',
            amount: '500',
            date: 'Oct 05, 2023',
            time: '01:45 PM',
            status: 'Processed',
            patient: 'Kavita Iyer',
            method: 'UPI'
        },
        {
            id: 'TXN-8836',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '1,100',
            date: 'Oct 04, 2023',
            time: '11:00 AM',
            status: 'Completed',
            patient: 'Rahul Dravid',
            method: 'Cash'
        },
        {
            id: 'TXN-8835',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '2,800',
            date: 'Oct 03, 2023',
            time: '04:30 PM',
            status: 'Completed',
            patient: 'Anita Nair',
            method: 'UPI'
        },
        {
            id: 'TXN-8834',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '750',
            date: 'Oct 02, 2023',
            time: '10:30 AM',
            status: 'Completed',
            patient: 'Suresh Raina',
            method: 'Card'
        },
        {
            id: 'TXN-8833',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '1,350',
            date: 'Oct 01, 2023',
            time: '02:00 PM',
            status: 'Completed',
            patient: 'Meera Das',
            method: 'UPI'
        },
        {
            id: 'TXN-8832',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '900',
            date: 'Sep 30, 2023',
            time: '09:15 AM',
            status: 'Completed',
            patient: 'Arun Kumar',
            method: 'Cash'
        },
        {
            id: 'TXN-8831',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '3,500',
            date: 'Sep 29, 2023',
            time: '03:45 PM',
            status: 'Completed',
            patient: 'Lakshmi Iyer',
            method: 'UPI'
        },
        {
            id: 'TXN-8830',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '500',
            date: 'Sep 28, 2023',
            time: '11:30 AM',
            status: 'Completed',
            patient: 'Vijay Sethu',
            method: 'Card'
        },
        {
            id: 'RFD-1207',
            type: 'refund',
            label: 'Refund Processed',
            amount: '1,000',
            date: 'Sep 27, 2023',
            time: '04:00 PM',
            status: 'Processed',
            patient: 'Sanjay Dutt',
            method: 'UPI'
        },
        {
            id: 'TXN-8829',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '2,200',
            date: 'Sep 26, 2023',
            time: '12:15 PM',
            status: 'Completed',
            patient: 'Karishma Kapoor',
            method: 'Cash'
        },
        {
            id: 'TXN-8828',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '1,800',
            date: 'Sep 25, 2023',
            time: '10:00 AM',
            status: 'Completed',
            patient: 'Shahrukh Khan',
            method: 'UPI'
        },
        {
            id: 'TXN-8827',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '4,000',
            date: 'Sep 24, 2023',
            time: '03:30 PM',
            status: 'Completed',
            patient: 'Salman Khan',
            method: 'Card'
        },
        {
            id: 'TXN-8826',
            type: 'payment',
            label: 'Invoice Paid',
            amount: '600',
            date: 'Sep 23, 2023',
            time: '09:45 AM',
            status: 'Completed',
            patient: 'Aamir Khan',
            method: 'UPI',
            breakdown: [
                { desc: 'Emergency Unit Charge', price: '1,500' },
                { desc: 'Medications', price: '600' }
            ]
        }
    ];

    return (
        <div className="page">
            <header className="page-header" style={{ alignItems: 'flex-start', textAlign: 'left' }}>
                <h1 style={{ fontSize: '20px', marginBottom: '8px' }}>Payments</h1>

                <div className="branch-selector-container">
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

            <section className="collection-grid">
                <CollectionSnapshot
                    label="Daily Collection"
                    amount={currentFinancials.daily.toLocaleString()}
                    trend={currentFinancials.dailyTrend}
                    icon={Banknote}
                    color="#10b981"
                    onClick={() => setIsSnapshotModalOpen(true)}
                />
                <CollectionSnapshot
                    label="Monthly Collection"
                    amount={currentFinancials.monthly.toLocaleString()}
                    trend={currentFinancials.monthlyTrend}
                    icon={Wallet}
                    color="#6366f1"
                    onClick={() => setIsRevenueModalOpen(true)}
                />
            </section>

            <section className="transactions">
                <div className="section-header">
                    <h3>Recent Transactions</h3>
                    <button className="view-all" onClick={() => setIsHistoryOpen(true)}>View All</button>
                </div>
                <div className="transaction-list glass">
                    {transactions.slice(0, 5).map(t => (
                        <TransactionItem key={t.id} data={t} onClick={setSelectedTrans} />
                    ))}
                </div>
            </section>

            <TransactionDetailModal
                isOpen={!!selectedTrans}
                onClose={() => setSelectedTrans(null)}
                transaction={selectedTrans}
            />

            <RevenueDetailsModal
                isOpen={isRevenueModalOpen}
                onClose={() => setIsRevenueModalOpen(false)}
                revenue={revenue}
            />

            <DailySnapshotDetailModal
                isOpen={isSnapshotModalOpen}
                onClose={() => setIsSnapshotModalOpen(false)}
            />

            <TransactionHistoryModal
                isOpen={isHistoryOpen}
                onClose={() => setIsHistoryOpen(false)}
                transactions={transactions}
                onTransactionClick={(t) => {
                    setSelectedTrans(t);
                }}
            />

            <style jsx>{`
                .page-header { width: 100%; display: flex; flex-direction: column; margin-bottom: 24px; max-width: 500px; }
                
                .branch-selector-container {
                    margin-bottom: 4px;
                    padding: 0;
                    overflow-x: auto;
                    -webkit-overflow-scrolling: touch;
                    width: 100%;
                }

                .branch-selector-container::-webkit-scrollbar {
                    display: none;
                }

                .branch-pills {
                    display: flex;
                    gap: 4px;
                }

                .branch-pill {
                    padding: 4px 10px;
                    border-radius: 8px;
                    background: #f1f5f9;
                    border: 1px solid #e2e8f0;
                    color: #64748b;
                    font-size: 10px;
                    font-weight: 700;
                    white-space: nowrap;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .branch-pill:hover {
                    background: #e2e8f0;
                    color: var(--text-main);
                }

                .branch-pill.active {
                    background: var(--primary);
                    color: white;
                    border-color: var(--primary);
                    box-shadow: 0 2px 8px rgba(16, 185, 129, 0.1);
                }
                .collection-grid {
                    display: flex;
                    gap: 16px;
                    width: 100%;
                    max-width: 500px;
                    margin-bottom: 24px;
                }
                .transactions { width: 100%; max-width: 500px; display: flex; flex-direction: column; align-items: stretch; }
                .section-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 16px;
                    width: 100%;
                    padding: 0 4px;
                }
                .view-all { background: none; color: var(--primary); font-size: 13px; font-weight: 600; }
                .transaction-list {
                    padding: 0 16px;
                    border-radius: var(--radius-lg);
                    width: 100%;
                }
      `}</style>
        </div>
    );
};

export default Payments;
