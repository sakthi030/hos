import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Dashboard from './pages/Dashboard';
import Appointments from './pages/Appointments';
import Doctors from './pages/Doctors';
import Payments from './pages/Payments';
import Settings from './pages/Settings';
import Login from './pages/Login';
import BottomNav from './components/BottomNav';
import SplashScreen from './components/SplashScreen';

const AppContent = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const isLoginPage = location.pathname === '/login';
  const [showSplash, setShowSplash] = useState(false);
  const [justLoggedIn, setJustLoggedIn] = useState(false);

  // Track when user just logged in
  useEffect(() => {
    if (isAuthenticated && !isLoginPage && !justLoggedIn) {
      setJustLoggedIn(true);
      setShowSplash(true);
    }
  }, [isAuthenticated, isLoginPage, justLoggedIn]);

  // Redirect logic
  useEffect(() => {
    if (!isAuthenticated && !isLoginPage) {
      navigate('/login');
      setJustLoggedIn(false);
    } else if (isAuthenticated && isLoginPage && !showSplash) {
      navigate('/');
    }
  }, [isAuthenticated, isLoginPage, navigate, showSplash]);

  const handleSplashComplete = () => {
    setShowSplash(false);
    navigate('/');
  };

  // Show splash screen after login
  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Prevent rendering protected content while unauthenticated to avoid crashes
  if (!isAuthenticated && !isLoginPage) {
    return null;
  }

  return (
    <>
      <div className="app-container">
        <main className="content">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Dashboard />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
      {!isLoginPage && <BottomNav />}
    </>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
