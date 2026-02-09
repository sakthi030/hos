import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogIn, UserCircle, Activity, Heart, Eye, EyeOff, Lock, User, AlertCircle, Hospital, Mail, CheckCircle2, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const navigate = useNavigate();
    const { login, isLoading } = useAuth();
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isRegister, setIsRegister] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError(''); // Clear error on input change
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            await login(formData.username, formData.password, 'staff');
            navigate('/');
        } catch (err) {
            setError(err.message);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate registration
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsSuccess(true);
        setTimeout(() => {
            setIsRegister(false);
            setIsSuccess(false);
        }, 3000);
    };

    return (
        <div className="login-page">
            {/* Animated Background */}
            <div className="animated-bg">
                <div className="orb orb-1"></div>
                <div className="orb orb-2"></div>
                <div className="orb orb-3"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="login-container glass"
            >
                {/* Brand Header */}
                <motion.div
                    className="brand"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    <div className="logo-icon">
                        <Heart size={32} fill="white" />
                    </div>
                    <h1>Clinic</h1>
                    <p>{isRegister ? 'Join our network' : 'Simplified Booking'}</p>
                </motion.div>

                {/* Tab Switcher */}
                <div className="tab-switcher">
                    <div className="tab-buttons">
                        <button
                            className={`tab-btn ${!isRegister ? 'active' : ''}`}
                            onClick={() => setIsRegister(false)}
                        >
                            <LogIn size={16} />
                            <span>Sign In</span>
                        </button>
                        <button
                            className={`tab-btn ${isRegister ? 'active' : ''}`}
                            onClick={() => setIsRegister(true)}
                        >
                            <UserPlus size={16} />
                            <span>Register Clinic</span>
                        </button>
                    </div>
                    <motion.div
                        className="tab-indicator"
                        animate={{ x: isRegister ? '100%' : '0%' }}
                        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                    />
                </div>

                {/* Success View */}
                {isSuccess ? (
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="success-view-register"
                    >
                        <div className="success-icon-wrapper-large">
                            <CheckCircle2 size={60} color="var(--primary)" />
                        </div>
                        <h3>Welcome to Clinic!</h3>
                        <p>Your clinic registration is successful. We are setting up your dashboard...</p>
                        <motion.div
                            className="setup-progress"
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 2 }}
                        />
                    </motion.div>
                ) : (
                    <AnimatePresence mode="wait">
                        <motion.form
                            key={isRegister ? 'register' : 'login'}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            onSubmit={isRegister ? handleRegister : handleLogin}
                            className="login-form"
                        >
                            {isRegister && (
                                <div className="form-group">
                                    <label>
                                        <Hospital size={16} />
                                        <span>Clinic Name</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="clinicName"
                                        placeholder="e.g. Health Hub Central"
                                        value={formData.clinicName}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                            )}

                            <div className="form-group">
                                <label>
                                    <User size={16} />
                                    <span>{isRegister ? 'Owner / Admin Name' : 'Username'}</span>
                                </label>
                                <input
                                    type="text"
                                    name="username"
                                    placeholder={isRegister ? "e.g. Dr. Sarah" : "Enter Username"}
                                    value={formData.username}
                                    onChange={handleInputChange}
                                    autoComplete="username"
                                    required
                                />
                            </div>

                            {isRegister && (
                                <div className="form-group">
                                    <label>
                                        <Mail size={16} />
                                        <span>Email Address</span>
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="admin@clinic.com"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                            )}

                            <div className="form-group">
                                <label>
                                    <Lock size={16} />
                                    <span>Password</span>
                                </label>
                                <div className="password-input">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        autoComplete="current-password"
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="toggle-password"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="error-message"
                                >
                                    <AlertCircle size={16} />
                                    <span>{error}</span>
                                </motion.div>
                            )}

                            {!isRegister && (
                                <div className="form-footer">
                                    <label className="remember-me">
                                        <input type="checkbox" />
                                        <span>Remember me</span>
                                    </label>
                                    <a href="#" className="forgot-password">Forgot password?</a>
                                </div>
                            )}

                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                disabled={isLoading}
                                className="login-submit-btn"
                            >
                                {isLoading ? (
                                    <>
                                        <motion.div
                                            className="spinner"
                                            animate={{ rotate: 360 }}
                                            transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                                        />
                                        <span>{isRegister ? 'Registering...' : 'Authenticating...'}</span>
                                    </>
                                ) : (
                                    <>
                                        {isRegister ? <UserPlus size={20} /> : <LogIn size={20} />}
                                        <span>{isRegister ? 'Register Clinic' : 'Sign In'}</span>
                                    </>
                                )}
                            </motion.button>
                        </motion.form>
                    </AnimatePresence>
                )}

                <p className="login-footer">
                    {isRegister ? 'By registering, you agree to our Terms' : 'Secure Administrative Access Only'}
                </p>
            </motion.div>

            <style jsx>{`
                .login-page {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 24px;
                    position: relative;
                    overflow: hidden;
                    background: #f8fafc;
                }

                /* Animated Background - Subtler */
                .animated-bg {
                    position: absolute;
                    inset: 0;
                    overflow: hidden;
                    opacity: 0.4;
                }

                .orb {
                    position: absolute;
                    border-radius: 50%;
                    filter: blur(80px);
                    opacity: 0.3;
                    animation: float 20s infinite ease-in-out;
                }

                .orb-1 {
                    width: 400px;
                    height: 400px;
                    background: #dcfce7;
                    top: -200px;
                    left: -200px;
                }

                .orb-2 {
                    width: 350px;
                    height: 350px;
                    background: #e0f2fe;
                    bottom: -150px;
                    right: -150px;
                }

                .orb-3 {
                    width: 300px;
                    height: 300px;
                    background: #f1f5f9;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                }

                @keyframes float {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    50% { transform: translate(30px, -30px) scale(1.05); }
                }

                .login-container {
                    width: 100%;
                    max-width: 440px;
                    background: white;
                    padding: 56px 40px;
                    border-radius: 32px;
                    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.05);
                    text-align: center;
                    position: relative;
                    z-index: 1;
                    border: 1px solid var(--border-color);
                }

                /* Brand */
                .brand {
                    margin-bottom: 40px;
                }

                .logo-icon {
                    width: 72px;
                    height: 72px;
                    background: var(--primary);
                    border-radius: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 20px;
                    box-shadow: 0 8px 20px rgba(16, 185, 129, 0.2);
                    border: 4px solid white;
                }

                .brand h1 {
                    font-size: 34px;
                    margin: 0 0 8px;
                    color: var(--text-main);
                    font-weight: 800;
                    letter-spacing: -1px;
                }

                .brand p {
                    font-size: 14px;
                    color: var(--text-muted);
                    font-weight: 800;
                    letter-spacing: 0.5px;
                    text-transform: uppercase;
                }

                /* Tab Switcher */
                .tab-switcher {
                    position: relative;
                    margin-bottom: 32px;
                    background: #f1f5f9;
                    border-radius: 18px;
                    padding: 6px;
                    border: 1px solid #e2e8f0;
                }

                .tab-buttons {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 6px;
                    position: relative;
                    z-index: 2;
                }

                .tab-btn {
                    background: transparent;
                    padding: 14px 16px;
                    border-radius: 14px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    color: #64748b;
                    font-weight: 800;
                    font-size: 14px;
                    transition: all 0.3s;
                    border: none;
                    cursor: pointer;
                }

                .tab-btn.active {
                    color: var(--primary);
                }

                .tab-indicator {
                    position: absolute;
                    top: 6px;
                    left: 6px;
                    width: calc(50% - 6px);
                    height: calc(100% - 12px);
                    background: white;
                    border-radius: 14px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
                    z-index: 1;
                    border: 1px solid #f1f5f9;
                }

                /* Login Form */
                .login-form {
                    text-align: left;
                    margin-bottom: 24px;
                }

                .form-group {
                    margin-bottom: 24px;
                }

                .form-group label {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 13px;
                    font-weight: 800;
                    color: var(--text-muted);
                    margin-bottom: 12px;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }

                .form-group input {
                    width: 100%;
                    padding: 16px;
                    background: #f8fafc;
                    border: 2px solid #f1f5f9;
                    border-radius: 16px;
                    font-size: 15px;
                    font-family: inherit;
                    transition: all 0.3s;
                    outline: none;
                    font-weight: 600;
                }

                .form-group input:focus {
                    background: white;
                    border-color: var(--primary);
                    box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.1);
                }

                .password-input {
                    position: relative;
                }

                .password-input input {
                    padding-right: 48px;
                }

                .toggle-password {
                    position: absolute;
                    right: 12px;
                    top: 50%;
                    transform: translateY(-50%);
                    background: transparent;
                    color: #94a3b8;
                    padding: 8px;
                    border-radius: 10px;
                    transition: all 0.2s;
                    border: none;
                    cursor: pointer;
                }

                .toggle-password:hover {
                    background: #e2e8f0;
                    color: var(--text-main);
                }

                .error-message {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 14px 18px;
                    background: #fef2f2;
                    border: 1px solid #fecaca;
                    border-radius: 12px;
                    color: #dc2626;
                    font-size: 13px;
                    font-weight: 700;
                    margin-bottom: 20px;
                }

                .form-footer {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 30px;
                }

                .remember-me {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 13px;
                    color: var(--text-muted);
                    cursor: pointer;
                    font-weight: 600;
                }

                .remember-me input {
                    width: 18px;
                    height: 18px;
                    cursor: pointer;
                    accent-color: var(--primary);
                }

                .forgot-password {
                    font-size: 13px;
                    color: var(--primary);
                    font-weight: 800;
                    text-decoration: none;
                }

                .forgot-password:hover {
                    text-decoration: underline;
                }

                .login-submit-btn {
                    width: 100%;
                    padding: 18px;
                    background: var(--primary);
                    color: white;
                    border-radius: 18px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    font-size: 16px;
                    font-weight: 800;
                    box-shadow: 0 10px 20px rgba(16, 185, 129, 0.15);
                    transition: all 0.3s;
                    border: none;
                    cursor: pointer;
                }

                .login-submit-btn:hover:not(:disabled) {
                    background: var(--primary-hover);
                    transform: translateY(-2px);
                    box-shadow: 0 12px 24px rgba(16, 185, 129, 0.25);
                }

                .login-submit-btn:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }

                .spinner {
                    width: 20px;
                    height: 20px;
                    border: 3px solid rgba(255, 255, 255, 0.3);
                    border-top-color: white;
                    border-radius: 50%;
                }

                .login-footer {
                    font-size: 11px;
                    color: var(--text-muted);
                    font-weight: 800;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                /* Responsive */
                @media (max-width: 480px) {
                    .login-container {
                        padding: 40px 28px;
                    }

                    .tab-btn span {
                        display: none;
                    }

                    .brand h1 {
                        font-size: 28px;
                    }
                }
            `}</style>
        </div>
    );
};

export default Login;
