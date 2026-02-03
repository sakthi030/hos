import React, { useState } from 'react';
import { Users, Calendar, IndianRupee, TrendingUp, Search, Filter, Stethoscope, UserPlus, CheckCircle, Clock, XCircle, Activity, FileText, Download, X, Eye } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const ManagementDashboard = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [assignmentForm, setAssignmentForm] = useState({ patient: '', doctor: '', reason: '' });
    const [showAssignmentSuccess, setShowAssignmentSuccess] = useState(false);
    const [recentAssignments, setRecentAssignments] = useState([]);
    const [showExportToast, setShowExportToast] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [showScheduleModal, setShowScheduleModal] = useState(false);

    // Mock Data
    const doctors = [
        { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Cardiology', status: 'Available', patients: 12 },
        { id: 2, name: 'Dr. Michael Chen', specialty: 'Dermatology', status: 'In Surgery', patients: 8 },
        { id: 3, name: 'Dr. Emily Davis', specialty: 'Pediatrics', status: 'Available', patients: 15 },
        { id: 4, name: 'Dr. James Wilson', specialty: 'Orthopedics', status: 'On Leave', patients: 0 },
        { id: 5, name: 'Dr. Linda Martinez', specialty: 'Neurology', status: 'Available', patients: 10 },
        { id: 6, name: 'Dr. Robert Taylor', specialty: 'General', status: 'Available', patients: 22 },
        { id: 7, name: 'Dr. Karen White', specialty: 'Psychiatry', status: 'Available', patients: 5 },
    ];
    const totalDoctorsCount = 20;

    // Mock Schedule Data
    const doctorSchedules = {
        1: [
            { day: 'Monday', time: '09:00 AM', patient: 'John Doe', condition: 'Routine Checkup', status: 'Confirmed' },
            { day: 'Monday', time: '10:30 AM', patient: 'Sarah Williams', condition: 'Follow-up', status: 'Confirmed' },
            { day: 'Tuesday', time: '09:00 AM', patient: 'Michael Brown', condition: 'Consultation', status: 'Pending' },
            { day: 'Wednesday', time: '11:00 AM', patient: 'Emily Davis', condition: 'Heart Checkup', status: 'Confirmed' },
            { day: 'Thursday', time: '02:00 PM', patient: 'Robert Johnson', condition: 'ECG Test', status: 'Confirmed' },
            { day: 'Friday', time: '09:30 AM', patient: 'Lisa Anderson', condition: 'Routine Checkup', status: 'Confirmed' },
        ],
        2: [
            { day: 'Monday', time: '10:00 AM', patient: 'Alice Cooper', condition: 'Skin Allergy', status: 'Confirmed' },
            { day: 'Tuesday', time: '02:00 PM', patient: 'David Lee', condition: 'Acne Treatment', status: 'Confirmed' },
            { day: 'Wednesday', time: '09:00 AM', patient: 'Jennifer White', condition: 'Consultation', status: 'Pending' },
            { day: 'Thursday', time: '11:00 AM', patient: 'Mark Taylor', condition: 'Follow-up', status: 'Confirmed' },
        ],
        3: [
            { day: 'Monday', time: '09:00 AM', patient: 'Baby Emma', condition: 'Vaccination', status: 'Confirmed' },
            { day: 'Monday', time: '10:00 AM', patient: 'Child Oliver', condition: 'Fever', status: 'Confirmed' },
            { day: 'Tuesday', time: '11:00 AM', patient: 'Baby Noah', condition: 'Checkup', status: 'Confirmed' },
            { day: 'Wednesday', time: '09:30 AM', patient: 'Child Sophia', condition: 'Cold', status: 'Pending' },
            { day: 'Friday', time: '10:00 AM', patient: 'Baby Liam', condition: 'Vaccination', status: 'Confirmed' },
        ],
    };

    const handleViewSchedule = (doctor) => {
        setSelectedDoctor(doctor);
        setShowScheduleModal(true);
    };

    const patients = [
        { id: 1, name: 'John Doe', age: 45, gender: 'Male', lastVisit: '2023-10-25', condition: 'Hypertension', payment: 'Paid', history: 'Regular Checkup' },
        { id: 2, name: 'Jane Smith', age: 32, gender: 'Female', lastVisit: '2023-10-24', condition: 'Dermatitis', payment: 'Pending', history: 'Skin Allergy Treatment' },
        { id: 3, name: 'Robert Johnson', age: 58, gender: 'Male', lastVisit: '2023-10-26', condition: 'Back Pain', payment: 'Overdue', history: 'Physiotherapy Session' },
        { id: 4, name: 'Emily Brown', age: 8, gender: 'Female', lastVisit: '2023-10-26', condition: 'Fever', payment: 'Paid', history: 'Viral Fever Medication' },
        { id: 5, name: 'Michael Pixie', age: 28, gender: 'Male', lastVisit: '2023-10-22', condition: 'Migraine', payment: 'Paid', history: 'Neurology Consult' },
        { id: 6, name: 'Alice Cooper', age: 34, gender: 'Female', lastVisit: '2023-10-28', condition: 'Pregnancy', payment: 'Paid', history: 'Prenatal Checkup' },
    ];

    const stats = [
        { label: 'Total Patients', value: '1,248', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+5% this month' },
        { label: 'Total Doctors', value: totalDoctorsCount, icon: Stethoscope, color: 'text-green-600', bg: 'bg-green-50', trend: 'Full Capacity' },
        { label: 'Total Revenue', value: '₹4.2L', icon: IndianRupee, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '+12% vs last week' },
        { label: 'Pending Payments', value: '18', icon: FileText, color: 'text-orange-600', bg: 'bg-orange-50', trend: 'Needs Attention' },
    ];

    // Chart Data
    const revenueData = [
        { name: 'Jan', value: 4000 },
        { name: 'Feb', value: 3000 },
        { name: 'Mar', value: 5000 },
        { name: 'Apr', value: 4500 },
        { name: 'May', value: 6000 },
        { name: 'Jun', value: 5500 },
    ];

    const demographicsData = [
        { name: 'Male', value: 55, color: '#3B82F6' },
        { name: 'Female', value: 40, color: '#EC4899' },
        { name: 'Other', value: 5, color: '#10B981' },
    ];

    const handleAssign = (e) => {
        e.preventDefault();
        const selectedPatient = patients.find(p => p.id === parseInt(assignmentForm.patient));
        const selectedDoctor = doctors.find(d => d.id === parseInt(assignmentForm.doctor));

        if (selectedPatient && selectedDoctor) {
            const newAssignment = {
                id: Date.now(),
                patientName: selectedPatient.name,
                doctorName: selectedDoctor.name,
                reason: assignmentForm.reason,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setRecentAssignments([newAssignment, ...recentAssignments]);
            setShowAssignmentSuccess(true);
            setAssignmentForm({ patient: '', doctor: '', reason: '' });
            setTimeout(() => setShowAssignmentSuccess(false), 3000);
        }
    };

    const handleExport = () => {
        setShowExportToast(true);
        setTimeout(() => setShowExportToast(false), 3000);
    };

    const filteredDoctors = doctors.filter(d =>
        d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredPatients = patients.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.condition.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-fadeIn pb-10">
            {/* Export Toast */}
            {showExportToast && (
                <div className="fixed top-4 right-4 bg-gray-800 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slideDown flex items-center gap-2">
                    <Download className="w-5 h-5 text-green-400" />
                    <span>Report downloaded successfully</span>
                </div>
            )}

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Staff Dashboard</h1>
                    <p className="text-gray-500 text-sm">Overview of hospital operations and assignments</p>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    {/* Search Bar */}
                    <div className="relative flex-1 md:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                        />
                    </div>
                    <button
                        onClick={handleExport}
                        className="bg-white border border-gray-200 text-gray-700 p-2.5 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
                        title="Download Report"
                    >
                        <Download className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 transition-hover hover:shadow-md hover:-translate-y-1 duration-300">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-xl ${stat.bg}`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <span className="text-xs font-semibold text-gray-500 bg-gray-50 px-2 py-1 rounded-full">{stat.trend}</span>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-gray-900 font-numeric">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Analytics Section */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-emerald-600" />
                        Revenue Trends (6 Months)
                    </h2>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    formatter={(value) => [`₹${value}`, 'Revenue']}
                                />
                                <Area type="monotone" dataKey="value" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Demographics Chart */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <Users className="w-5 h-5 text-blue-600" />
                        Patient Demographics
                    </h2>
                    <div className="h-64 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={demographicsData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {demographicsData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] text-center pointer-events-none">
                            <span className="text-3xl font-bold text-gray-900">1.2k</span>
                            <p className="text-xs text-gray-500">Patients</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Column: Availability & Registry */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Doctor Availability */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[400px]">
                        <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <Stethoscope className="w-5 h-5 text-blue-600" />
                                Doctor Availability
                            </h2>
                            <span className="text-xs font-medium text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                                {filteredDoctors.length} staff found
                            </span>
                        </div>
                        <div className="overflow-auto flex-1 p-0">
                            <table className="w-full text-left border-collapse">
                                <thead className="sticky top-0 bg-white shadow-sm z-10">
                                    <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                                        <th className="px-5 py-3 font-semibold">Doctor Name</th>
                                        <th className="px-5 py-3 font-semibold">Specialty</th>
                                        <th className="px-5 py-3 font-semibold">Status</th>
                                        <th className="px-5 py-3 font-semibold text-right">Patients</th>
                                        <th className="px-5 py-3 font-semibold text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {filteredDoctors.length > 0 ? (
                                        filteredDoctors.map((doctor) => (
                                            <tr key={doctor.id} className="group hover:bg-gray-50 transition-colors">
                                                <td className="px-5 py-3">
                                                    <div className="font-medium text-gray-900">{doctor.name}</div>
                                                </td>
                                                <td className="px-5 py-3 text-gray-600 text-sm">{doctor.specialty}</td>
                                                <td className="px-5 py-3">
                                                    <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium border ${doctor.status === 'Available' ? 'bg-green-50 text-green-700 border-green-100' :
                                                        doctor.status === 'In Surgery' ? 'bg-orange-50 text-orange-700 border-orange-100' :
                                                            'bg-gray-50 text-gray-600 border-gray-100'
                                                        }`}>
                                                        <span className={`w-1.5 h-1.5 rounded-full ${doctor.status === 'Available' ? 'bg-green-500' :
                                                            doctor.status === 'In Surgery' ? 'bg-orange-500' :
                                                                'bg-gray-400'
                                                            }`} />
                                                        {doctor.status}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-3 text-right font-numeric text-gray-900">{doctor.patients}</td>
                                                <td className="px-5 py-3 text-center">
                                                    <button
                                                        onClick={() => handleViewSchedule(doctor)}
                                                        className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-medium rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300"
                                                    >
                                                        <Eye className="w-3.5 h-3.5" />
                                                        View Schedule
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="text-center py-10 text-gray-400">
                                                No doctors found matching "{searchTerm}"
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Patient Registry */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
                        <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <Users className="w-5 h-5 text-purple-600" />
                                Patient Registry
                            </h2>
                            <button className="text-purple-600 text-sm font-medium hover:text-purple-700 transition-colors">View Directory</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50/30">
                                    <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                                        <th className="px-5 py-3 font-semibold">Patient</th>
                                        <th className="px-5 py-3 font-semibold">Diagnosis/History</th>
                                        <th className="px-5 py-3 font-semibold">Payment</th>
                                        <th className="px-5 py-3 font-semibold text-right">Last Visit</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {filteredPatients.length > 0 ? (
                                        filteredPatients.map((patient) => (
                                            <tr key={patient.id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-5 py-3">
                                                    <div className="font-medium text-gray-900">{patient.name}</div>
                                                    <div className="text-xs text-gray-400">{patient.age} yrs • {patient.gender}</div>
                                                </td>
                                                <td className="px-5 py-3">
                                                    <div className="text-sm text-gray-700">{patient.condition}</div>
                                                    <div className="text-xs text-gray-400">{patient.history}</div>
                                                </td>
                                                <td className="px-5 py-3">
                                                    <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${patient.payment === 'Paid' ? 'bg-green-50 text-green-700' :
                                                        patient.payment === 'Pending' ? 'bg-yellow-50 text-yellow-700' :
                                                            'bg-red-50 text-red-700'
                                                        }`}>
                                                        {patient.payment}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-3 text-right text-sm text-gray-500 font-numeric">
                                                    {new Date(patient.lastVisit).toLocaleDateString()}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="text-center py-10 text-gray-400">
                                                No patients found matching "{searchTerm}"
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Right Column: Interactive Modules */}
                <div className="space-y-6">

                    {/* Patient Assignment Module */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[100px] -z-0 opacity-50" />
                        <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 relative z-10">
                            <UserPlus className="w-5 h-5 text-blue-600" />
                            Assign Patient
                        </h2>

                        {showAssignmentSuccess ? (
                            <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center animate-fadeIn">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <CheckCircle className="w-6 h-6 text-green-600" />
                                </div>
                                <h3 className="font-bold text-green-800 mb-1">Assigned Successfully!</h3>
                                <p className="text-xs text-green-700">The patient has been added to the doctor's queue.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleAssign} className="space-y-4 relative z-10">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Select Patient</label>
                                    <select
                                        required
                                        className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-gray-50 hover:bg-white transition-colors cursor-pointer"
                                        value={assignmentForm.patient}
                                        onChange={(e) => setAssignmentForm({ ...assignmentForm, patient: e.target.value })}
                                    >
                                        <option value="">Choose a patient...</option>
                                        {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Assign Doctor</label>
                                    <select
                                        required
                                        className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-gray-50 hover:bg-white transition-colors cursor-pointer"
                                        value={assignmentForm.doctor}
                                        onChange={(e) => setAssignmentForm({ ...assignmentForm, doctor: e.target.value })}
                                    >
                                        <option value="">Choose a doctor...</option>
                                        {doctors.filter(d => d.status === 'Available').map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Clinical Notes / Reason</label>
                                    <textarea
                                        className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm h-24 resize-none bg-gray-50 hover:bg-white transition-colors"
                                        placeholder="Enter brief details..."
                                        value={assignmentForm.reason}
                                        onChange={(e) => setAssignmentForm({ ...assignmentForm, reason: e.target.value })}
                                    />
                                </div>
                                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 flex items-center justify-center gap-2 active:scale-[0.98]">
                                    Confirm Assignment
                                    <ChevronRightIcon className="w-4 h-4" />
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Recent Activities Section */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-5 border-b border-gray-100 flex justify-between items-center">
                            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <Activity className="w-5 h-5 text-orange-600" />
                                Recent Assignments
                            </h2>
                        </div>
                        <div className="p-0">
                            {recentAssignments.length > 0 ? (
                                <div className="divide-y divide-gray-50">
                                    {recentAssignments.map((activity) => (
                                        <div key={activity.id} className="p-4 hover:bg-gray-50 transition-colors animate-slideDown">
                                            <div className="flex justify-between text-xs text-gray-400 mb-1">
                                                <span>{activity.time}</span>
                                                <span className="font-semibold text-blue-600">New Assignment</span>
                                            </div>
                                            <p className="text-sm font-medium text-gray-900">
                                                <span className="font-bold">{activity.doctorName}</span> assigned to <span className="font-bold">{activity.patientName}</span>
                                            </p>
                                            {activity.reason && <p className="text-xs text-gray-500 mt-1 italic">"{activity.reason}"</p>}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-8 text-center bg-gray-50/50">
                                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 text-gray-400">
                                        <Clock className="w-6 h-6" />
                                    </div>
                                    <p className="text-sm text-gray-500">No new assignments made in this session.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Schedule Modal */}
            {showScheduleModal && selectedDoctor && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn">
                    <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden animate-scaleIn">
                        {/* Modal Header */}
                        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-5 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center backdrop-blur">
                                    <Stethoscope className="w-7 h-7 text-white" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-white">{selectedDoctor.name}</h2>
                                    <p className="text-blue-100 text-sm">{selectedDoctor.specialty} • Weekly Schedule</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setShowScheduleModal(false)}
                                className="p-2 hover:bg-white/20 rounded-lg transition-all duration-300"
                            >
                                <X className="w-6 h-6 text-white" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
                            {doctorSchedules[selectedDoctor.id] ? (
                                <div className="space-y-4">
                                    {/* Schedule Info */}
                                    <div className="flex items-center gap-2 text-sm text-gray-600 bg-blue-50 px-4 py-3 rounded-xl border border-blue-100">
                                        <Calendar className="w-4 h-4 text-blue-600" />
                                        <span>Showing appointments for the current week</span>
                                    </div>

                                    {/* Group by Day */}
                                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => {
                                        const dayAppointments = doctorSchedules[selectedDoctor.id].filter(apt => apt.day === day);
                                        if (dayAppointments.length === 0) return null;

                                        return (
                                            <div key={day} className="bg-gray-50 rounded-2xl p-5 border border-gray-100 hover:shadow-md transition-all">
                                                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                                    {day}
                                                    <span className="ml-auto text-xs font-medium text-gray-500">
                                                        {dayAppointments.length} {dayAppointments.length === 1 ? 'Appointment' : 'Appointments'}
                                                    </span>
                                                </h3>
                                                <div className="space-y-3">
                                                    {dayAppointments.map((apt, idx) => (
                                                        <div
                                                            key={idx}
                                                            className="bg-white rounded-xl p-4 border border-gray-200 hover:border-blue-300 hover:shadow-sm transition-all group"
                                                        >
                                                            <div className="flex items-start justify-between gap-4">
                                                                <div className="flex-1">
                                                                    <div className="flex items-center gap-3 mb-2">
                                                                        <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-lg">
                                                                            <Clock className="w-4 h-4 text-blue-600" />
                                                                            <span className="text-sm font-semibold text-blue-900">{apt.time}</span>
                                                                        </div>
                                                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${apt.status === 'Confirmed'
                                                                                ? 'bg-green-50 text-green-700 border border-green-200'
                                                                                : 'bg-yellow-50 text-yellow-700 border border-yellow-200'
                                                                            }`}>
                                                                            {apt.status}
                                                                        </span>
                                                                    </div>
                                                                    <div className="space-y-1">
                                                                        <p className="font-semibold text-gray-900 flex items-center gap-2">
                                                                            <Users className="w-4 h-4 text-gray-400" />
                                                                            {apt.patient}
                                                                        </p>
                                                                        <p className="text-sm text-gray-600 flex items-center gap-2 ml-6">
                                                                            <Activity className="w-3.5 h-3.5 text-gray-400" />
                                                                            {apt.condition}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="text-center py-16">
                                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Calendar className="w-10 h-10 text-gray-400" />
                                    </div>
                                    <p className="text-gray-500 text-lg font-medium">No appointments scheduled</p>
                                    <p className="text-gray-400 text-sm mt-2">This doctor has no upcoming appointments</p>
                                </div>
                            )}
                        </div>

                        {/* Modal Footer */}
                        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                            <p className="text-sm text-gray-600">
                                Total Appointments: <span className="font-semibold text-gray-900">
                                    {doctorSchedules[selectedDoctor.id]?.length || 0}
                                </span>
                            </p>
                            <button
                                onClick={() => setShowScheduleModal(false)}
                                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 font-medium"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const ChevronRightIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6" /></svg>
);

export default ManagementDashboard;
