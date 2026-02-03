import React, { useState } from 'react';
import { Moon, Sun, User, Globe, ChevronRight, Layout, Palette, Type } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('profile');
    const { user } = useAuth();

    // Theme State
    const [darkMode, setDarkMode] = useState(false);
    const [themeColor, setThemeColor] = useState('pink');

    // Language State
    const [language, setLanguage] = useState('English');

    // Profile State
    const [profileData, setProfileData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '+91 98765 43210',
        gender: user?.gender || 'Not Specified',
        role: user?.role || 'user'
    });

    const languages = [
        { code: 'en', name: 'English', flag: '🇬🇧' },
        { code: 'es', name: 'Spanish', flag: '🇪🇸' },
        { code: 'fr', name: 'French', flag: '🇫🇷' },
        { code: 'de', name: 'German', flag: '🇩🇪' },
        { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
    ];

    const themes = [
        { id: 'blue', name: 'Ocean Blue', color: 'bg-blue-600' },
        { id: 'purple', name: 'Royal Purple', color: 'bg-purple-600' },
        { id: 'green', name: 'Nature Green', color: 'bg-green-600' },
        { id: 'orange', name: 'Sunset Orange', color: 'bg-orange-600' },
    ];

    const [showSuccess, setShowSuccess] = useState(false);

    const handleSave = () => {
        // Simulate API call
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    const renderProfileSettings = () => (
        <div className="space-y-6 animate-fadeIn">
            {showSuccess && (
                <div className="bg-green-50 text-green-700 p-4 rounded-lg flex items-center gap-2 mb-4 border border-green-200">
                    <div className="w-5 h-5 bg-green-500 rounded-full text-white flex items-center justify-center text-xs font-bold">✓</div>
                    Profile updated successfully!
                </div>
            )}
            <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            value={profileData.name}
                            onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                            className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                        <input
                            type="email"
                            value={profileData.email}
                            readOnly
                            className="w-full p-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                        <input
                            type="tel"
                            value={profileData.phone}
                            onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                            className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                        <input
                            type="text"
                            value={profileData.role}
                            readOnly
                            className="w-full p-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 uppercase font-semibold text-xs tracking-wider"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                        <select
                            value={profileData.gender}
                            onChange={(e) => setProfileData({ ...profileData, gender: e.target.value })}
                            className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                            <option value="Not Specified">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                            <option value="Prefer not to say">Prefer not to say</option>
                        </select>
                    </div>
                </div>
            </div>
            <div className="flex justify-end pt-4">
                <button
                    onClick={handleSave}
                    className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                    Save Changes
                </button>
            </div>
        </div>
    );

    const renderThemeSettings = () => (
        <div className="space-y-8 animate-fadeIn">
            <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Appearance</h3>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-full ${darkMode ? 'bg-gray-800 text-white' : 'bg-yellow-100 text-yellow-600'}`}>
                            {darkMode ? <Moon size={24} /> : <Sun size={24} />}
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900">Dark Mode</h4>
                            <p className="text-sm text-gray-500">Reduce eye strain in low-light environments</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${darkMode ? 'bg-blue-600' : 'bg-gray-200'}`}
                    >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                </div>
            </div>

            <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Accent Color</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {themes.map((theme) => (
                        <button
                            key={theme.id}
                            onClick={() => setThemeColor(theme.id)}
                            className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${themeColor === theme.id ? 'border-blue-600 bg-blue-50' : 'border-transparent hover:bg-gray-50'
                                }`}
                        >
                            <div className={`w-6 h-6 rounded-full ${theme.color} shadow-sm`} />
                            <span className="font-medium text-gray-700">{theme.name}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderLanguageSettings = () => (
        <div className="space-y-6 animate-fadeIn">
            <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Application Language</h3>
                <p className="text-gray-500 mb-6">Select the default language for the interface.</p>

                <div className="space-y-3">
                    {languages.map((lang) => (
                        <label
                            key={lang.code}
                            className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${language === lang.name ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:border-gray-200'
                                }`}
                        >
                            <div className="flex items-center gap-4">
                                <span className="text-2xl">{lang.flag}</span>
                                <span className="font-semibold text-gray-900">{lang.name}</span>
                            </div>
                            <input
                                type="radio"
                                name="language"
                                value={lang.name}
                                checked={language === lang.name}
                                onChange={(e) => setLanguage(e.target.value)}
                                className="w-5 h-5 text-blue-600 focus:ring-blue-500"
                            />
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Navigation */}
                <div className="md:w-64 flex-shrink-0">
                    <nav className="space-y-2">
                        <button
                            onClick={() => setActiveTab('profile')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${activeTab === 'profile' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            <User size={20} />
                            Profile
                        </button>
                        <button
                            onClick={() => setActiveTab('theme')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${activeTab === 'theme' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            <Palette size={20} />
                            Theme
                        </button>
                        <button
                            onClick={() => setActiveTab('language')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${activeTab === 'language' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            <Globe size={20} />
                            Language
                        </button>
                    </nav>
                </div>

                {/* Content Area */}
                <div className="flex-1 bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 min-h-[500px]">
                    {activeTab === 'profile' && renderProfileSettings()}
                    {activeTab === 'theme' && renderThemeSettings()}
                    {activeTab === 'language' && renderLanguageSettings()}
                </div>
            </div>
        </div>
    );
};

export default Settings;
