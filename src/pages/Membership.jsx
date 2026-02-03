
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Crown, Calendar, CheckCircle, ArrowRight } from 'lucide-react';

const Membership = () => {
    const { user } = useAuth();

    // Protect route: Only for patients
    if (user?.role !== 'patient' && user?.role !== 'Patient') {
        return <Navigate to="/" replace />;
    }

    const membershipPlans = [
        {
            name: 'Basic',
            price: '₹499',
            period: '/month',
            features: [
                'Access to general consultations',
                'Basic health tracking',
                'Email support',
                'Monthly health reports',
            ],
            color: 'from-gray-600 to-gray-700',
            current: user?.membershipType === 'Basic',
        },
        {
            name: 'Premium',
            price: '₹999',
            period: '/month',
            features: [
                'All Basic features',
                'Priority appointment booking',
                'Specialist consultations',
                '24/7 phone support',
                'Advanced health analytics',
                'Prescription management',
            ],
            color: 'from-blue-600 to-purple-600',
            popular: true,
            current: user?.membershipType === 'Premium',
        },
        {
            name: 'Elite',
            price: '₹1,999',
            period: '/month',
            features: [
                'All Premium features',
                'Dedicated health advisor',
                'Home visit consultations',
                'Unlimited specialist access',
                'Family health management',
                'Emergency services',
            ],
            color: 'from-purple-600 to-pink-600',
            current: user?.membershipType === 'Elite',
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl mb-4 shadow-lg">
                        <Crown className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Plan</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Select the perfect membership plan for your healthcare needs
                    </p>
                </div>

                {/* Current Membership Status */}
                {user && (
                    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
                        <div className="flex items-center justify-between flex-wrap gap-4">
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Current Membership</p>
                                <p className="text-2xl font-bold text-gray-900">{user.membershipType}</p>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <Calendar className="w-5 h-5" />
                                <div>
                                    <p className="text-sm">Expires on</p>
                                    <p className="font-semibold">{new Date(user.membershipExpiry).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Membership Plans */}
                <div className="grid md:grid-cols-3 gap-8">
                    {membershipPlans.map((plan, index) => (
                        <div
                            key={index}
                            className={`bg - white rounded - 2xl shadow - xl p - 8 border - 2 transition - all hover: scale - 105 ${plan.current ? 'border-blue-500' : 'border-gray-100'
                                } ${plan.popular ? 'relative' : ''} `}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                                        Most Popular
                                    </span>
                                </div>
                            )}

                            {plan.current && (
                                <div className="absolute -top-4 right-4">
                                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                                        Current Plan
                                    </span>
                                </div>
                            )}

                            <div className="text-center mb-6">
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                                <div className="flex items-baseline justify-center">
                                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                                    <span className="text-gray-600 ml-1">{plan.period}</span>
                                </div>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                className={`w - full py - 3 px - 4 rounded - lg font - medium transition - all flex items - center justify - center gap - 2 ${plan.current
                                        ? 'bg-gray-100 text-gray-600 cursor-not-allowed'
                                        : `bg-gradient-to-r ${plan.color} text-white hover:shadow-lg`
                                    } `}
                                disabled={plan.current}
                            >
                                {plan.current ? 'Current Plan' : 'Upgrade Now'}
                                {!plan.current && <ArrowRight className="w-5 h-5" />}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Membership;
