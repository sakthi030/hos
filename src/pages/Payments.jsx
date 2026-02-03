import React, { useState } from 'react';
import {
    CreditCard,
    Wallet,
    Clock,
    CheckCircle,
    AlertCircle,
    Download,
    Calendar,
    IndianRupee,
    ArrowRight,
    Building2,
} from 'lucide-react';

const Payments = () => {
    const [selectedBill, setSelectedBill] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [showPaymentForm, setShowPaymentForm] = useState(false);

    const pendingBills = [
        {
            id: 1,
            description: 'Annual Membership Renewal',
            date: '2026-01-25',
            amount: 2500,
            status: 'pending',
            category: 'Membership',
            breakdown: [
                { label: 'Consultation Fee', amount: '₹1,500' },
                { label: 'Entry Fee', amount: '₹500' },
                { label: 'Maintenance Fee', amount: '₹300' },
                { label: 'Delay Penalty', amount: '₹200', isPenalty: true },
            ]
        },
        {
            id: 2,
            description: 'Lab Tests - Blood Panel',
            date: '2026-02-01',
            amount: 950,
            status: 'pending',
            category: 'Lab Tests',
            breakdown: [
                { label: 'Lab Service Fee', amount: '₹800' },
                { label: 'Sample Collection', amount: '₹100' },
                { label: 'Report Processing', amount: '₹50' },
                { label: 'Penalty', amount: '₹0', isPenalty: true },
            ]
        },
        {
            id: 3,
            description: 'Prescription - Medications',
            date: '2026-01-18',
            amount: 450,
            status: 'pending',
            category: 'Pharmacy',
            breakdown: [
                { label: 'Medication Cost', amount: '₹400' },
                { label: 'Service Charge', amount: '₹50' },
            ]
        },
    ];

    const transactionHistory = [
        {
            id: 101,
            description: 'Consultation - Dr. Michael Chen',
            date: '2026-01-15',
            amount: 600,
            status: 'completed',
            paymentMethod: 'Credit Card',
            transactionId: 'TXN001234567',
        },
        // ... (rest of transaction history remains same)
    ];

    const handlePayment = () => {
        if (selectedBill && paymentMethod) {
            alert(`Payment of ₹${selectedBill.amount} processed successfully via ${paymentMethod}!`);
            setShowPaymentForm(false);
            setSelectedBill(null);
        }
    };

    const totalPending = pendingBills.reduce((sum, bill) => sum + bill.amount, 0);

    return (
        <div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header and Summary Cards Logic ... (Keep existing header) */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Payments & Billing</h1>
                    <p className="text-gray-600 mt-2">Manage your payments and view transaction history</p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-8">
                    {/* ... (Keep existing summary cards) */}
                    <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg p-6 text-white">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm opacity-90">Total Pending</span>
                            <AlertCircle className="w-5 h-5" />
                        </div>
                        <p className="text-3xl font-bold">₹{totalPending.toLocaleString()}</p>
                        <p className="text-sm opacity-90 mt-1">{pendingBills.length} pending bills</p>
                    </div>

                    <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm opacity-90">Paid This Month</span>
                            <CheckCircle className="w-5 h-5" />
                        </div>
                        <p className="text-3xl font-bold">₹2,799</p>
                        <p className="text-sm opacity-90 mt-1">3 transactions</p>
                    </div>

                    <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm opacity-90">Wallet Balance</span>
                            <Wallet className="w-5 h-5" />
                        </div>
                        <p className="text-3xl font-bold">₹500</p>
                        <button className="mt-2 text-sm bg-white/20 hover:bg-white/30 px-3 py-1 rounded-lg transition-colors">
                            Add Money
                        </button>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Pending Bills */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Pending Bills</h2>

                            {pendingBills.length > 0 ? (
                                <div className="space-y-6">
                                    {pendingBills.map((bill) => (
                                        <div
                                            key={bill.id}
                                            className={`rounded-xl border-2 transition-all overflow-hidden ${selectedBill?.id === bill.id
                                                ? 'border-blue-500 ring-4 ring-blue-50'
                                                : 'border-gray-100'
                                                }`}
                                        >
                                            {/* Bill Header */}
                                            <div className={`p-4 ${selectedBill?.id === bill.id ? 'bg-blue-50' : 'bg-gray-50'}`}>
                                                <div className="flex items-start justify-between">
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded">
                                                                {bill.category}
                                                            </span>
                                                            <span className="text-xs text-gray-500 flex items-center gap-1">
                                                                <Calendar className="w-3 h-3" />
                                                                Due: {new Date(bill.date).toLocaleDateString()}
                                                            </span>
                                                        </div>
                                                        <h3 className="font-bold text-gray-900 text-lg">{bill.description}</h3>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="flex items-center justify-end gap-1">
                                                            <IndianRupee className="w-5 h-5 text-gray-700" />
                                                            <span className="text-2xl font-bold text-gray-900">{bill.amount}</span>
                                                        </div>
                                                        <button
                                                            onClick={() => {
                                                                setSelectedBill(bill);
                                                                setShowPaymentForm(true);
                                                            }}
                                                            className="mt-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm rounded-lg font-medium hover:shadow-lg transition-all"
                                                        >
                                                            Pay Now
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Detailed Breakdown */}
                                            {bill.breakdown && (
                                                <div className="p-4 bg-white border-t border-gray-100">
                                                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Fee Breakdown</p>
                                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                        {bill.breakdown.map((item, idx) => (
                                                            <div key={idx} className={`p-2 rounded-lg ${item.isPenalty ? 'bg-red-50 border border-red-100' : 'bg-gray-50'}`}>
                                                                <p className={`text-xs ${item.isPenalty ? 'text-red-600 font-medium' : 'text-gray-500'}`}>
                                                                    {item.label}
                                                                </p>
                                                                <p className={`font-semibold ${item.isPenalty ? 'text-red-700' : 'text-gray-900'}`}>
                                                                    {item.amount}
                                                                </p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                                    <p className="text-gray-600">No pending bills</p>
                                </div>
                            )}
                        </div>

                        {/* Transaction History */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Transaction History</h2>

                            <div className="space-y-3">
                                {transactionHistory.map((transaction) => (
                                    <div
                                        key={transaction.id}
                                        className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-gray-900">{transaction.description}</h3>
                                                <div className="flex items-center gap-3 mt-1 text-sm text-gray-600">
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="w-3 h-3" />
                                                        {new Date(transaction.date).toLocaleDateString()}
                                                    </span>
                                                    <span>•</span>
                                                    <span>{transaction.paymentMethod}</span>
                                                </div>
                                                <p className="text-xs text-gray-500 mt-1">ID: {transaction.transactionId}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-lg font-bold text-gray-900">₹{transaction.amount}</p>
                                                <span className="inline-flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full mt-1">
                                                    <CheckCircle className="w-3 h-3" />
                                                    Paid
                                                </span>
                                            </div>
                                        </div>
                                        <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
                                            <Download className="w-4 h-4" />
                                            Download Receipt
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Payment Form */}
                    <div className="space-y-6">
                        {showPaymentForm && selectedBill ? (
                            <>
                                {/* Payment Summary */}
                                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                                    <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Summary</h3>
                                    <div className="space-y-3 mb-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Bill Amount</span>
                                            <span className="font-semibold">₹{selectedBill.amount}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Processing Fee</span>
                                            <span className="font-semibold">₹0</span>
                                        </div>
                                        <div className="border-t pt-3 flex justify-between">
                                            <span className="font-bold text-gray-900">Total Amount</span>
                                            <span className="font-bold text-xl text-gray-900">₹{selectedBill.amount}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Payment Method Selection */}
                                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                                    <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Method</h3>

                                    <div className="space-y-3">
                                        <button
                                            onClick={() => setPaymentMethod('card')}
                                            className={`w-full p-4 rounded-lg border-2 transition-all text-left ${paymentMethod === 'card'
                                                ? 'border-blue-500 bg-blue-50'
                                                : 'border-gray-200 hover:border-gray-300'
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <CreditCard className="w-5 h-5 text-blue-600" />
                                                <div>
                                                    <p className="font-semibold text-gray-900">Credit/Debit Card</p>
                                                    <p className="text-xs text-gray-600">Visa, Mastercard, RuPay</p>
                                                </div>
                                            </div>
                                        </button>

                                        <button
                                            onClick={() => setPaymentMethod('upi')}
                                            className={`w-full p-4 rounded-lg border-2 transition-all text-left ${paymentMethod === 'upi'
                                                ? 'border-blue-500 bg-blue-50'
                                                : 'border-gray-200 hover:border-gray-300'
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <Wallet className="w-5 h-5 text-purple-600" />
                                                <div>
                                                    <p className="font-semibold text-gray-900">UPI</p>
                                                    <p className="text-xs text-gray-600">Google Pay, PhonePe, Paytm</p>
                                                </div>
                                            </div>
                                        </button>

                                        <button
                                            onClick={() => setPaymentMethod('netbanking')}
                                            className={`w-full p-4 rounded-lg border-2 transition-all text-left ${paymentMethod === 'netbanking'
                                                ? 'border-blue-500 bg-blue-50'
                                                : 'border-gray-200 hover:border-gray-300'
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <Building2 className="w-5 h-5 text-green-600" />
                                                <div>
                                                    <p className="font-semibold text-gray-900">Net Banking</p>
                                                    <p className="text-xs text-gray-600">All major banks</p>
                                                </div>
                                            </div>
                                        </button>
                                    </div>

                                    <button
                                        onClick={handlePayment}
                                        className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
                                    >
                                        Pay ₹{selectedBill.amount}
                                        <ArrowRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl shadow-sm p-8 text-center">
                                <CreditCard className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                                <p className="text-gray-600">Select a bill to make payment</p>
                            </div>
                        )}

                        {/* Quick Actions */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
                            <div className="space-y-2">
                                <button className="w-full p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-left transition-colors">
                                    <p className="font-medium text-gray-900">Download All Receipts</p>
                                    <p className="text-xs text-gray-600">Get all transaction receipts</p>
                                </button>
                                <button className="w-full p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-left transition-colors">
                                    <p className="font-medium text-gray-900">Payment History Report</p>
                                    <p className="text-xs text-gray-600">Generate monthly report</p>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payments;
