import React, { useState } from 'react';
import { Droplet, MapPin, Clock, Calendar, CheckCircle2 } from 'lucide-react';

const DonorDashboard = () => {
    const [isAvailable, setIsAvailable] = useState(true);

    // Mock requests data
    const nearbyRequests = [
        {
            id: 1,
            patientName: 'Jane Smith',
            hospital: 'City General Hospital',
            distance: '2.5 km',
            bloodGroup: 'O+',
            units: 2,
            urgency: 'Critical',
            time: '2 hours ago'
        },
        {
            id: 2,
            patientName: 'Robert Johnson',
            hospital: 'Westside Medical Center',
            distance: '5.1 km',
            bloodGroup: 'O+',
            units: 1,
            urgency: 'High',
            time: '5 hours ago'
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Welcome back, John!</h1>
                        <p className="text-gray-600">Your blood group: <span className="font-bold text-blood-600">O+</span></p>
                    </div>

                    <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                        <span className="text-sm font-medium text-gray-700">Donation Availability:</span>
                        <button
                            onClick={() => setIsAvailable(!isAvailable)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blood-500 focus:ring-offset-2 ${isAvailable ? 'bg-green-500' : 'bg-gray-200'}`}
                        >
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isAvailable ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                        <span className={`text-sm font-semibold ${isAvailable ? 'text-green-600' : 'text-gray-500'}`}>
                            {isAvailable ? 'Available' : 'Unavailable'}
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Main Content - Urgent Requests */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold text-gray-900">Urgent Requests Near You</h2>
                            <span className="bg-blood-100 text-blood-800 text-xs px-2.5 py-0.5 rounded-full font-medium">
                                {nearbyRequests.length} active
                            </span>
                        </div>

                        {nearbyRequests.length > 0 ? (
                            <div className="space-y-4">
                                {nearbyRequests.map((request) => (
                                    <div key={request.id} className="bg-white rounded-xl shadow-sm border border-blood-100 p-6 hover:shadow-md transition-shadow">
                                        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="text-lg font-bold text-gray-900">{request.patientName}</h3>
                                                    <span className="bg-red-100 text-red-800 text-xs px-2 py-0.5 rounded flex items-center gap-1 font-semibold">
                                                        {request.urgency}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-gray-600 flex items-center gap-1">
                                                    <MapPin className="h-4 w-4" /> {request.hospital} ({request.distance})
                                                </p>
                                            </div>
                                            <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2 sm:gap-1">
                                                <div className="text-3xl font-black text-blood-600">{request.bloodGroup}</div>
                                                <div className="text-sm text-gray-500 font-medium">{request.units} Unit{request.units > 1 ? 's' : ''} Needed</div>
                                            </div>
                                        </div>

                                        <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                                            <span className="text-sm text-gray-500 flex items-center gap-1">
                                                <Clock className="h-4 w-4" /> Posted {request.time}
                                            </span>
                                            <button className="bg-blood-50 text-blood-700 hover:bg-blood-600 hover:text-white px-4 py-2 rounded-lg font-medium transition-colors border border-blood-200 hover:border-transparent">
                                                Accept Request
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
                                <div className="mx-auto w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
                                    <CheckCircle2 className="h-8 w-8 text-green-500" />
                                </div>
                                <h3 className="text-lg font-medium text-gray-900 mb-1">No urgent requests nearby</h3>
                                <p className="text-gray-500">We will notify you when someone in your area needs {<span className="font-semibold">O+</span>} blood.</p>
                            </div>
                        )}
                    </div>

                    {/* Sidebar - Profile Stats */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Droplet className="h-5 w-5 text-blood-600" />
                                Impact Summary
                            </h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center pb-4 border-b border-gray-50">
                                    <span className="text-gray-600">Total Donations</span>
                                    <span className="font-bold text-gray-900 text-xl">3</span>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-gray-50">
                                    <span className="text-gray-600">Lives Saved</span>
                                    <span className="font-bold text-green-600 text-xl">9</span>
                                </div>
                                <div className="flex flex-col gap-1 pt-2">
                                    <span className="text-sm text-gray-500 flex items-center gap-2">
                                        <Calendar className="h-4 w-4" /> Next eligible date:
                                    </span>
                                    <span className="font-medium text-gray-900 decoration-blood-500 decoration-2 underline-offset-4 underline">
                                        Available Now
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-blood-600 rounded-xl shadow-sm text-white p-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
                            <h3 className="font-bold text-lg mb-2 relative z-10">Refer a Friend</h3>
                            <p className="text-blood-100 text-sm mb-4 relative z-10">Invite friends to join BloodMe and expand your local donor community.</p>
                            <button className="bg-white text-blood-600 w-full py-2 rounded-lg font-semibold hover:bg-gray-50 transition-colors relative z-10">
                                Share Invite Link
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default DonorDashboard;
