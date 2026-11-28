import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Clock, Share2, Eye } from 'lucide-react';

const RecipientDashboard = () => {
    // Mock requests data
    const myRequests = [
        {
            id: 1,
            patientName: 'Sarah Jenkins',
            bloodGroup: 'A-',
            units: 3,
            status: 'Open',
            matches: 5,
            dateNeeded: 'Tomorrow, High Urgency',
        },
        {
            id: 2,
            patientName: 'William Jenkins',
            bloodGroup: 'B+',
            units: 1,
            status: 'Fulfilled',
            matches: 12,
            dateNeeded: 'Last Week, Routine',
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Patient Dashboard</h1>
                        <p className="text-gray-600">Manage your blood requests and find donors instantly.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link to="/request" className="flex items-center gap-2 bg-blood-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blood-700 transition-colors shadow-sm">
                            <Plus className="h-5 w-5" />
                            New Request
                        </Link>
                        <Link to="/search" className="flex items-center gap-2 bg-white text-gray-700 border border-gray-300 px-5 py-2.5 rounded-lg font-medium hover:bg-gray-50 transition-colors shadow-sm">
                            <Search className="h-5 w-5" />
                            Find Donors
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Main Content - Active Requests */}
                    <div className="lg:col-span-2 space-y-6">
                        <h2 className="text-xl font-bold text-gray-900">Your Blood Requests</h2>

                        {myRequests.length > 0 ? (
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y divide-gray-100 overflow-hidden">
                                {myRequests.map((request) => (
                                    <div key={request.id} className="p-6 hover:bg-gray-50 transition-colors">
                                        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="text-lg font-bold text-gray-900">{request.patientName}</h3>
                                                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium border ${request.status === 'Open' ? 'bg-orange-50 text-orange-700 border-orange-200' : 'bg-green-50 text-green-700 border-green-200'}`}>
                                                        {request.status}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-gray-600 flex items-center gap-1">
                                                    <Clock className="h-4 w-4" /> {request.dateNeeded}
                                                </p>
                                            </div>
                                            <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2 sm:gap-1">
                                                <div className="text-2xl font-black text-blood-600">{request.bloodGroup}</div>
                                                <div className="text-sm text-gray-500 font-medium">{request.units} Unit{request.units > 1 ? 's' : ''}</div>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center justify-between border-t border-gray-50 pt-4">
                                            <div className="flex items-center gap-2">
                                                <div className="flex -space-x-2">
                                                    {[1, 2, 3].map((i) => (
                                                        <img key={i} className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src={`https://i.pravatar.cc/100?img=${i}`} alt="" />
                                                    ))}
                                                </div>
                                                <span className="text-sm text-gray-600 font-medium ml-2">
                                                    {request.matches} Donors Notified
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <button aria-label="Share Request" className="p-2 text-gray-400 hover:text-blood-600 transition-colors">
                                                    <Share2 className="h-5 w-5" />
                                                </button>
                                                <button className="text-sm font-medium text-blood-600 hover:text-blood-700 flex items-center gap-1">
                                                    <Eye className="h-4 w-4" /> View Details
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center py-16">
                                <div className="mx-auto w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                                    <Search className="h-8 w-8 text-gray-400" />
                                </div>
                                <h3 className="text-lg font-medium text-gray-900 mb-1">No past requests</h3>
                                <p className="text-gray-500 mb-6">You haven't made any blood requests yet.</p>
                                <Link to="/request" className="inline-flex bg-blood-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blood-700 transition-colors shadow-sm">
                                    Create First Request
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Sidebar - Support/Resources */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                Need Help?
                            </h3>
                            <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                                If you are facing a medical emergency and cannot find donors on the platform, please contact our 24/7 helpline immediately.
                            </p>
                            <a href="tel:104" className="block w-full text-center bg-gray-900 text-white py-2.5 rounded-lg font-medium hover:bg-black transition-colors">
                                Call 104 (Emergency)
                            </a>
                        </div>

                        <div className="bg-orange-50 rounded-xl shadow-sm border border-orange-100 p-6">
                            <h3 className="font-bold text-orange-900 mb-2">How Matching Works</h3>
                            <ul className="text-orange-800 text-sm space-y-2 list-disc pl-5 marker:text-orange-400">
                                <li>We search within a 10km radius first.</li>
                                <li>We notify 100% compatible donors via App and SMS.</li>
                                <li>Wait 15 mins for responses before expanding the radius to 25km.</li>
                            </ul>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default RecipientDashboard;
