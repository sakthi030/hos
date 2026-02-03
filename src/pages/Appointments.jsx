import React, { useState } from 'react';
import {
    Calendar as CalendarIcon,
    Clock,
    User,
    Stethoscope,
    Search,
    ChevronLeft,
    ChevronRight,
    CheckCircle,
    AlertCircle,
    Filter,
} from 'lucide-react';

const Appointments = () => {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterSpecialty, setFilterSpecialty] = useState('all');
    const [showBookingForm, setShowBookingForm] = useState(false);

    const doctors = [
        {
            id: 1,
            name: 'Dr. Sarah Johnson',
            specialty: 'Cardiologist',
            experience: '15 years',
            rating: 4.8,
            avatar: 'SJ',
            available: true,
        },
        {
            id: 2,
            name: 'Dr. Michael Chen',
            specialty: 'General Physician',
            experience: '10 years',
            rating: 4.9,
            avatar: 'MC',
            available: true,
        },
        {
            id: 3,
            name: 'Dr. Emily Davis',
            specialty: 'Dermatologist',
            experience: '12 years',
            rating: 4.7,
            avatar: 'ED',
            available: true,
        },
        {
            id: 4,
            name: 'Dr. James Wilson',
            specialty: 'Orthopedic',
            experience: '20 years',
            rating: 4.9,
            avatar: 'JW',
            available: false,
        },
        {
            id: 5,
            name: 'Dr. Lisa Anderson',
            specialty: 'Pediatrician',
            experience: '8 years',
            rating: 4.6,
            avatar: 'LA',
            available: true,
        },
    ];

    const timeSlots = [
        '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
        '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
        '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
    ];

    const specialties = ['all', 'Cardiologist', 'General Physician', 'Dermatologist', 'Orthopedic', 'Pediatrician'];

    const filteredDoctors = doctors.filter(doctor => {
        const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesSpecialty = filterSpecialty === 'all' || doctor.specialty === filterSpecialty;
        return matchesSearch && matchesSpecialty;
    });

    const handleBookAppointment = () => {
        if (selectedDoctor && selectedDate && selectedTime) {
            alert(`Appointment booked with ${selectedDoctor.name} on ${selectedDate.toLocaleDateString()} at ${selectedTime}`);
            setShowBookingForm(false);
            setSelectedDoctor(null);
            setSelectedTime(null);
        }
    };

    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const days = [];
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(new Date(year, month, i));
        }
        return days;
    };

    const changeMonth = (increment) => {
        setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + increment, 1));
    };

    const isToday = (date) => {
        const today = new Date();
        return date && date.toDateString() === today.toDateString();
    };

    const isSelected = (date) => {
        return date && date.toDateString() === selectedDate.toDateString();
    };

    return (
        <div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Book an Appointment</h1>
                    <p className="text-gray-600 mt-2">Choose your doctor and preferred time slot</p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column - Doctor Selection */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Search and Filter */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="flex-1 relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        type="text"
                                        placeholder="Search doctors..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>
                                <div className="relative">
                                    <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <select
                                        value={filterSpecialty}
                                        onChange={(e) => setFilterSpecialty(e.target.value)}
                                        className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                                    >
                                        {specialties.map(specialty => (
                                            <option key={specialty} value={specialty}>
                                                {specialty === 'all' ? 'All Specialties' : specialty}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Doctors List */}
                        <div className="space-y-4">
                            {filteredDoctors.map((doctor) => (
                                <div
                                    key={doctor.id}
                                    className={`bg-white rounded-xl shadow-sm border-2 transition-all hover:shadow-md ${selectedDoctor?.id === doctor.id
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-gray-100'
                                        } ${!doctor.available ? 'opacity-60' : ''}`}
                                >
                                    <div className="p-6">
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start gap-4 flex-1">
                                                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                                                    {doctor.avatar}
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="text-xl font-bold text-gray-900">{doctor.name}</h3>
                                                    <div className="flex items-center gap-2 mt-1 text-gray-600">
                                                        <Stethoscope className="w-4 h-4" />
                                                        <span className="text-sm">{doctor.specialty}</span>
                                                    </div>
                                                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                                                        <span>{doctor.experience} experience</span>
                                                        <span className="flex items-center gap-1">
                                                            ⭐ {doctor.rating}
                                                        </span>
                                                    </div>
                                                    <div className="mt-3">
                                                        {doctor.available ? (
                                                            <span className="inline-flex items-center gap-1 text-xs text-green-600 bg-green-50 px-3 py-1 rounded-full">
                                                                <CheckCircle className="w-3 h-3" />
                                                                Available
                                                            </span>
                                                        ) : (
                                                            <span className="inline-flex items-center gap-1 text-xs text-red-600 bg-red-50 px-3 py-1 rounded-full">
                                                                <AlertCircle className="w-3 h-3" />
                                                                Not Available
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => {
                                                    if (doctor.available) {
                                                        setSelectedDoctor(doctor);
                                                        setShowBookingForm(true);
                                                    }
                                                }}
                                                disabled={!doctor.available}
                                                className={`px-6 py-2 rounded-lg font-medium transition-all ${doctor.available
                                                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg'
                                                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                                    }`}
                                            >
                                                Select
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column - Booking Form */}
                    <div className="space-y-6">
                        {/* Calendar */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-bold text-gray-900">Select Date</h3>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => changeMonth(-1)}
                                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>
                                    <span className="text-sm font-medium min-w-[120px] text-center">
                                        {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                                    </span>
                                    <button
                                        onClick={() => changeMonth(1)}
                                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                    >
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-7 gap-2">
                                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                                    <div key={day} className="text-center text-xs font-semibold text-gray-600 py-2">
                                        {day}
                                    </div>
                                ))}
                                {getDaysInMonth(selectedDate).map((date, index) => (
                                    <button
                                        key={index}
                                        onClick={() => date && setSelectedDate(date)}
                                        disabled={!date || date < new Date().setHours(0, 0, 0, 0)}
                                        className={`aspect-square rounded-lg text-sm font-medium transition-all ${!date
                                            ? 'invisible'
                                            : isSelected(date)
                                                ? 'bg-blue-600 text-white'
                                                : isToday(date)
                                                    ? 'bg-blue-100 text-blue-600'
                                                    : date < new Date().setHours(0, 0, 0, 0)
                                                        ? 'text-gray-300 cursor-not-allowed'
                                                        : 'hover:bg-gray-100 text-gray-700'
                                            }`}
                                    >
                                        {date?.getDate()}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Time Slots */}
                        {showBookingForm && selectedDoctor && (
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">Select Time</h3>
                                <div className="grid grid-cols-2 gap-2">
                                    {timeSlots.map((time) => (
                                        <button
                                            key={time}
                                            onClick={() => setSelectedTime(time)}
                                            className={`py-3 px-4 rounded-lg text-sm font-medium transition-all ${selectedTime === time
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                                                }`}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Booking Summary */}
                        {showBookingForm && selectedDoctor && (
                            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                                <h3 className="text-lg font-bold mb-4">Booking Summary</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        <User className="w-5 h-5" />
                                        <span className="text-sm">{selectedDoctor.name}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CalendarIcon className="w-5 h-5" />
                                        <span className="text-sm">{selectedDate.toLocaleDateString()}</span>
                                    </div>
                                    {selectedTime && (
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-5 h-5" />
                                            <span className="text-sm">{selectedTime}</span>
                                        </div>
                                    )}
                                </div>
                                <button
                                    onClick={handleBookAppointment}
                                    disabled={!selectedTime}
                                    className="w-full mt-6 bg-white text-blue-600 py-3 px-4 rounded-lg font-medium hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Confirm Booking
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Appointments;
