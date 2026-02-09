import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowLeft,
    Building2,
    Users2,
    Stethoscope,
    Banknote,
    ChevronRight,
    Plus
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AddClinicModal from '../components/AddClinicModal';
import AddEmployeeModal from '../components/AddEmployeeModal';
import AddCategoryModal from '../components/AddCategoryModal';
import AddFeeModal from '../components/AddFeeModal';

const SettingItem = ({ icon: Icon, title, description, onClick }) => (
    <motion.div
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className="setting-card glass"
    >
        <div className="setting-icon">
            <Icon size={22} />
        </div>
        <div className="setting-content">
            <h4>{title}</h4>
            <p>{description}</p>
        </div>
        <ChevronRight size={18} className="chevron" />
        <style jsx>{`
      .setting-card {
        padding: 14px;
        border-radius: 16px;
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 12px;
        cursor: pointer;
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        background: white;
        border: 1px solid var(--border-color);
        box-shadow: 0 2px 4px -1px rgb(0 0 0 / 0.02);
      }
      .setting-card:hover { 
        transform: translateY(-2px); 
        border-color: var(--primary);
        box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.05);
      }
      .setting-icon {
        width: 40px;
        height: 40px;
        border-radius: 12px;
        background: var(--primary-light);
        color: var(--primary);
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid #dcfce7;
      }
      .setting-content {
        flex: 1;
      }
      .setting-content h4 {
        font-size: 14px;
        margin: 0 0 2px 0;
        font-weight: 800;
        color: var(--text-main);
      }
      .setting-content p {
        font-size: 12px;
        color: var(--text-muted);
        margin: 0;
        font-weight: 600;
      }
      .chevron {
        color: #94a3b8;
      }
    `}</style>
    </motion.div>
);

const ManagementVew = ({ title, onBack, onAdd, children }) => (
    <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        className="management-view"
    >
        <div className="view-header">
            <button onClick={onBack} className="back-btn"><ArrowLeft size={20} /></button>
            <h3>{title}</h3>
            {onAdd && <button onClick={onAdd} className="add-btn-small"><Plus size={18} /></button>}
        </div>
        <div className="view-content">
            {children}
        </div>
        <style jsx>{`
      .management-view {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: #f8fafc;
        z-index: 10002;
        padding: 16px 16px;
        max-width: 600px;
        margin: 0 auto;
      }
      .view-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 24px;
      }
      .back-btn, .add-btn-small {
        background: white;
        width: 44px;
        height: 44px;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05);
        border: 1px solid var(--border-color);
        cursor: pointer;
        transition: all 0.2s;
        color: #64748b;
      }
      .back-btn:hover { background: #f1f5f9; color: var(--text-main); }
      .add-btn-small {
        background: var(--primary);
        color: white;
        border: none;
      }
      .add-btn-small:hover { background: var(--primary-hover); transform: translateY(-1px); }
    `}</style>
    </motion.div>
);

const Settings = () => {
    const navigate = useNavigate();
    const [activeSection, setActiveSection] = useState(null);
    const [isAddClinicModalOpen, setIsAddClinicModalOpen] = useState(false);
    const [isAddEmployeeModalOpen, setIsAddEmployeeModalOpen] = useState(false);
    const [isAddCategoryModalOpen, setIsAddCategoryModalOpen] = useState(false);
    const [isAddFeeModalOpen, setIsAddFeeModalOpen] = useState(false);

    const sections = [
        { id: 'clinics', icon: Building2, title: 'Manage Clinics', description: 'Add or update clinic locations' },
        { id: 'employees', icon: Users2, title: 'Employees', description: 'Receptionists, Assistants, and Staff' },
        { id: 'fees', icon: Banknote, title: 'Fees Configuration', description: 'Configure pricing and billing' },
    ];

    const renderContent = () => {
        switch (activeSection) {
            case 'clinics':
                return (
                    <ManagementVew
                        title="Clinics"
                        onBack={() => setActiveSection(null)}
                        onAdd={() => setIsAddClinicModalOpen(true)}
                    >
                        <div className="list-item glass">
                            <div>
                                <strong>Central Clinic</strong>
                                <p>Downtown, City Center</p>
                            </div>
                            <span className="badge">Active</span>
                        </div>
                        <style jsx>{`
              .list-item {
                padding: 20px;
                border-radius: 18px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 16px;
                background: white;
                border: 1px solid var(--border-color);
                box-shadow: 0 2px 4px rgba(0,0,0,0.02);
              }
              .badge {
                font-size: 11px;
                padding: 4px 10px;
                background: #dcfce7;
                color: #166534;
                border-radius: 10px;
                font-weight: 800;
                text-transform: uppercase;
                letter-spacing: 0.5px;
              }
            `}</style>
                    </ManagementVew>
                );
            case 'employees':
                return (
                    <ManagementVew
                        title="Employees"
                        onBack={() => setActiveSection(null)}
                        onAdd={() => setIsAddEmployeeModalOpen(true)}
                    >
                        <div className="list-item glass">
                            <div>
                                <strong>Jane Cooper</strong>
                                <p>Senior Receptionist</p>
                            </div>
                            <span className="role-tag">Staff</span>
                        </div>
                        <style jsx>{`
              .list-item { 
                padding: 20px; 
                border-radius: 18px; 
                display: flex; 
                justify-content: space-between; 
                align-items: center; 
                margin-bottom: 16px; 
                background: white;
                border: 1px solid var(--border-color);
                box-shadow: 0 2px 4px rgba(0,0,0,0.02);
              }
              .role-tag { 
                font-size: 11px; 
                padding: 4px 10px; 
                background: #e0e7ff; 
                color: #3730a3; 
                border-radius: 10px; 
                font-weight: 800; 
                text-transform: uppercase;
                letter-spacing: 0.5px;
              }
            `}</style>
                    </ManagementVew>
                );
            case 'fees':
                return (
                    <ManagementVew
                        title="Fees"
                        onBack={() => setActiveSection(null)}
                        onAdd={() => setIsAddFeeModalOpen(true)}
                    >
                        <div className="list-item glass">
                            <div>
                                <strong>Entry Fee</strong>
                                <p>$50.00</p>
                            </div>
                        </div>
                        <div className="list-item glass">
                            <div>
                                <strong>Maintenance Fee</strong>
                                <p>$100.00</p>
                            </div>
                        </div>
                        <div className="list-item glass">
                            <div>
                                <strong>Caution Deposit</strong>
                                <p>$100.00</p>
                            </div>
                        </div>
                    </ManagementVew>
                );
            default:
                return null;
        }
    };

    return (
        <div className="page">
            <header className="page-header">
                <h1>Settings</h1>
            </header>

            <div className="settings-list">
                {sections.map(section => (
                    <SettingItem
                        key={section.id}
                        {...section}
                        onClick={() => setActiveSection(section.id)}
                    />
                ))}
            </div>

            <AnimatePresence>
                {activeSection && renderContent()}
            </AnimatePresence>

            <AddClinicModal
                isOpen={isAddClinicModalOpen}
                onClose={() => setIsAddClinicModalOpen(false)}
            />

            <AddEmployeeModal
                isOpen={isAddEmployeeModalOpen}
                onClose={() => setIsAddEmployeeModalOpen(false)}
            />

            <AddCategoryModal
                isOpen={isAddCategoryModalOpen}
                onClose={() => setIsAddCategoryModalOpen(false)}
            />

            <AddFeeModal
                isOpen={isAddFeeModalOpen}
                onClose={() => setIsAddFeeModalOpen(false)}
            />

            <style jsx>{`
                .page-header { width: 100%; display: flex; flex-direction: column; margin-bottom: 20px; align-items: flex-start; max-width: 500px; margin-left: auto; margin-right: auto; }
                .page-header h1 { font-size: 24px; font-weight: 800; color: var(--text-main); margin: 0; letter-spacing: -0.5px; }
                .settings-list {
                    display: flex;
                    flex-direction: column;
                    width: 100%;
                    max-width: 500px;
                    margin: 0 auto;
                }
            `}</style>
        </div>
    );
};

export default Settings;
