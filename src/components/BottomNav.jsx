import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Calendar, Stethoscope, Droplet, CreditCard, Settings } from 'lucide-react';
import './BottomNav.css';

const BottomNav = () => {
  const { user } = useAuth();

  const tabs = [
    {
      name: 'Dashboard',
      icon: <LayoutDashboard size={20} />,
      path: '/',
    },
    {
      name: 'Appointments',
      icon: <Calendar size={20} />,
      path: '/appointments',
    },
    {
      name: 'Doctors',
      icon: <Stethoscope size={20} />,
      path: '/doctors',
      hideForRoles: ['doctor']
    },
    {
      name: 'Payments',
      icon: <CreditCard size={20} />,
      path: '/payments',
    },
    {
      name: 'Settings',
      icon: <Settings size={20} />,
      path: '/settings',
    },
  ];

  // Filter tabs based on user role
  const visibleTabs = tabs.filter(tab => {
    if (tab.hideForRoles && user?.role) {
      return !tab.hideForRoles.includes(user.role);
    }
    return true;
  });

  return (
    <nav className="bottom-nav glass">
      {visibleTabs.map((tab) => (
        <NavLink
          key={tab.path}
          to={tab.path}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          {({ isActive }) => (
            <>
              <motion.div
                whileTap={{ scale: 0.9 }}
                className="emoji-wrapper"
                animate={{
                  transition: { type: 'spring', stiffness: 300, damping: 20 }
                }}
              >
                <motion.span
                  className="emoji"
                  animate={{
                    scale: isActive ? 1.1 : 1,
                  }}
                >
                  {tab.icon}
                </motion.span>
              </motion.div>
              <span className="nav-label">{tab.name}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;
