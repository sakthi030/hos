import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, CreditCard, User, Mail, Phone, MapPin, Save } from 'lucide-react';

const PatientDashboard = () => {
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState({
        name: 'Alex Johnson',
        age: '28',
        email: 'alex.j@example.com',
        mobile: '+91 98765 43210',
        address: '123, Green Park, Tech City',
        gender: 'Male'
    });

    const handleSave = () => {
        setIsEditing(false);
        alert('Profile updated successfully!');
    };

    return (
        <div className="space-y-8">
            {/* Personal Data Module */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <User className="w-5 h-5 text-blue-600" />
                        My Profile
                    </h2>
                    <button
                        onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isEditing
                            ? 'bg-green-600 text-white hover:bg-green-700'
                            : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                            }`}
                    >
                        {isEditing ? 'Save Changes' : 'Edit Profile'}
                    </button>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-500">Full Name</label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    value={profile.name}
                                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                    className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                />
                            ) : (
                                <p className="text-gray-900 font-medium text-lg">{profile.name}</p>
                            )}
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-500">Age</label>
                            {isEditing ? (
                                <input
                                    type="number"
                                    value={profile.age}
                                    onChange={(e) => setProfile({ ...profile, age: e.target.value })}
                                    className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                />
                            ) : (
                                <p className="text-gray-900 font-medium text-lg">{profile.age} Years</p>
                            )}
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-500">Gender</label>
                            {isEditing ? (
                                <select
                                    value={profile.gender}
                                    onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                                    className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            ) : (
                                <p className="text-gray-900 font-medium text-lg">{profile.gender}</p>
                            )}
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-500">Email Address</label>
                            {isEditing ? (
                                <input
                                    type="email"
                                    value={profile.email}
                                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                                    className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                />
                            ) : (
                                <div className="flex items-center gap-2 mt-1">
                                    <Mail className="w-4 h-4 text-gray-400" />
                                    <p className="text-gray-900">{profile.email}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-500">Mobile Number</label>
                            {isEditing ? (
                                <input
                                    type="tel"
                                    value={profile.mobile}
                                    onChange={(e) => setProfile({ ...profile, mobile: e.target.value })}
                                    className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                />
                            ) : (
                                <div className="flex items-center gap-2 mt-1">
                                    <Phone className="w-4 h-4 text-gray-400" />
                                    <p className="text-gray-900">{profile.mobile}</p>
                                </div>
                            )}
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-500">Address</label>
                            {isEditing ? (
                                <textarea
                                    value={profile.address}
                                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                                    className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    rows="2"
                                />
                            ) : (
                                <div className="flex items-center gap-2 mt-1">
                                    <MapPin className="w-4 h-4 text-gray-400" />
                                    <p className="text-gray-900">{profile.address}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Access Modules */}
            <div className="grid md:grid-cols-2 gap-6">
                <div
                    onClick={() => navigate('/appointments')}
                    className="cursor-pointer group bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-white/20 rounded-lg">
                            <Calendar className="w-8 h-8 text-white" />
                        </div>
                        <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">Active</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-1">Book Appointments</h3>
                    <p className="text-blue-100 text-sm">Find doctors & schedule visits</p>
                </div>

                <div
                    onClick={() => navigate('/payments')}
                    className="cursor-pointer group bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-white/20 rounded-lg">
                            <CreditCard className="w-8 h-8 text-white" />
                        </div>
                        <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">3 Pending</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-1">Payments</h3>
                    <p className="text-purple-100 text-sm">View bills & transaction history</p>
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
