import React, { useState } from 'react';
import { Search, MapPin, Phone, Star, Activity, Heart, Stethoscope, Baby, Brain, Eye, User } from 'lucide-react';

const DoctorDashboard = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSpec, setSelectedSpec] = useState('All');

    // 20 Mock Doctors with requested specializations and random stats
    const doctors = [
        { id: 1, name: 'Dr. Sarah Wilson', spec: 'Cardiology (Heart)', apps: 18, rating: 4.9, icon: Heart, color: 'text-red-500' },
        { id: 2, name: 'Dr. James Chen', spec: 'Pulmonology (Lungs)', apps: 12, rating: 4.8, icon: Activity, color: 'text-blue-500' },
        { id: 3, name: 'Dr. Emily Brooks', spec: 'ENT (Ears)', apps: 15, rating: 4.7, icon: Activity, color: 'text-yellow-600' }, // Using general icon for ENT
        { id: 4, name: 'Dr. Michael Chang', spec: 'Ophthalmology (Eye)', apps: 10, rating: 4.9, icon: Eye, color: 'text-emerald-500' },
        { id: 5, name: 'Dr. Lisa Anderson', spec: 'Nephrology (Kidney)', apps: 9, rating: 4.8, icon: Activity, color: 'text-orange-500' },
        { id: 6, name: 'Dr. Robert Taylor', spec: 'Pediatrics (Kids)', apps: 22, rating: 4.9, icon: Baby, color: 'text-pink-500' },
        { id: 7, name: 'Dr. Maria Garcia', spec: 'Gynecology (Women)', apps: 16, rating: 4.8, icon: User, color: 'text-purple-500' },
        { id: 8, name: 'Dr. David Kim', spec: 'Neurology (Brain)', apps: 8, rating: 4.9, icon: Brain, color: 'text-indigo-500' },
        { id: 9, name: 'Dr. Jennifer Wu', spec: 'Dermatology (Skin)', apps: 25, rating: 4.7, icon: User, color: 'text-rose-400' },
        { id: 10, name: 'Dr. Thomas Moore', spec: 'Orthopedics (Bones)', apps: 14, rating: 4.6, icon: Activity, color: 'text-slate-600' },
        { id: 11, name: 'Dr. Jessica Martinez', spec: 'Psychiatry', apps: 7, rating: 4.8, icon: Brain, color: 'text-violet-500' },
        { id: 12, name: 'Dr. William Brown', spec: 'Urology', apps: 11, rating: 4.7, icon: Activity, color: 'text-cyan-600' },
        { id: 13, name: 'Dr. Elizabeth White', spec: 'Endocrinology', apps: 13, rating: 4.8, icon: Activity, color: 'text-teal-500' },
        { id: 14, name: 'Dr. Daniel Lee', spec: 'Gastroenterology', apps: 17, rating: 4.9, icon: Activity, color: 'text-lime-600' },
        { id: 15, name: 'Dr. Patricia Miller', spec: 'Rheumatology', apps: 5, rating: 4.6, icon: Activity, color: 'text-amber-600' },
        { id: 16, name: 'Dr. Kevin Jones', spec: 'Oncology', apps: 9, rating: 4.9, icon: Activity, color: 'text-red-600' },
        { id: 17, name: 'Dr. Nancy Davis', spec: 'Hematology', apps: 6, rating: 4.8, icon: Activity, color: 'text-red-400' },
        { id: 18, name: 'Dr. Steven Clark', spec: 'Allergy & Immunology', apps: 19, rating: 4.7, icon: Activity, color: 'text-green-500' },
        { id: 19, name: 'Dr. Sandra Hall', spec: 'Infectious Disease', apps: 8, rating: 4.8, icon: Activity, color: 'text-purple-600' },
        { id: 20, name: 'Dr. Paul Allen', spec: 'Plastic Surgery', apps: 4, rating: 4.9, icon: User, color: 'text-orange-400' },
    ];

    const filteredDoctors = doctors.filter(doc =>
        (selectedSpec === 'All' || doc.spec.includes(selectedSpec)) &&
        doc.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const categories = ['All', 'Heart', 'Lungs', 'Eye', 'Kidney', 'Kids', 'Women', 'Brain'];

    return (
        <div className="space-y-8 animate-fadeIn">
            {/* Header & Stats */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Hospital Staff Directory</h1>
                    <p className="text-gray-500 mt-1">Manage and view status of all 20 specialists</p>
                </div>
                <div className="flex gap-4">
                    <div className="text-center px-4 py-2 bg-blue-50 rounded-xl">
                        <p className="text-sm text-blue-600 font-medium">Total Staff</p>
                        <p className="text-2xl font-bold text-blue-700">20</p>
                    </div>
                    <div className="text-center px-4 py-2 bg-green-50 rounded-xl">
                        <p className="text-sm text-green-600 font-medium">Active Now</p>
                        <p className="text-2xl font-bold text-green-700">16</p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedSpec(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedSpec === cat
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search doctors..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            </div>

            {/* Doctors Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredDoctors.map((doctor) => (
                    <div key={doctor.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all group">
                        <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-xl bg-gray-50 group-hover:bg-blue-50 transition-colors`}>
                                <doctor.icon className={`w-6 h-6 ${doctor.color}`} />
                            </div>
                            <span className="flex items-center gap-1 text-xs font-semibold bg-green-50 text-green-700 px-2.5 py-1 rounded-full border border-green-100">
                                <Activity className="w-3 h-3" />
                                Available
                            </span>
                        </div>

                        <h3 className="font-bold text-gray-900 mb-1">{doctor.name}</h3>
                        <p className="text-sm text-gray-500 mb-3 font-medium">{doctor.spec}</p>

                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4 bg-gray-50 p-3 rounded-lg">
                            <div className="flex-1 text-center border-r border-gray-200">
                                <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-0.5">Rating</p>
                                <div className="flex items-center justify-center gap-1 font-bold text-gray-900">
                                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                    {doctor.rating}
                                </div>
                            </div>
                            <div className="flex-1 text-center">
                                <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-0.5">Today's Apps</p>
                                <p className="font-bold text-2xl text-blue-600">{doctor.apps}</p>
                            </div>
                        </div>

                        <button className="w-full py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 hover:text-gray-900 transition-colors">
                            View Schedule
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DoctorDashboard;
