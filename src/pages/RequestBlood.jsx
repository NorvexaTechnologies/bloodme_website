import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Clock, AlertCircle, Users } from 'lucide-react';

const RequestBlood = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        patientName: '',
        bloodGroup: '',
        units: '',
        hospital: '',
        city: '',
        urgency: 'Medium',
        dateNeeded: '',
        notes: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Blood request submitted:', formData);
        // After submission, navigate to recipient dashboard
        navigate('/recipient-dashboard');
    };

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">

                    {/* Form Header */}
                    <div className="bg-blood-600 px-8 py-10 text-white text-center">
                        <AlertCircle className="h-12 w-12 mx-auto mb-4 opacity-90" />
                        <h1 className="text-3xl font-extrabold mb-2">Create Blood Request</h1>
                        <p className="text-blood-100">Fill in the patient details to notify eligible donors locally.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8">
                        <div className="space-y-8">

                            {/* Patient Details */}
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-4 flex items-center gap-2">
                                    <Users className="h-5 w-5 text-blood-600" /> Patient Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Patient Full Name</label>
                                        <input type="text" name="patientName" required value={formData.patientName} onChange={handleChange} className="w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-blood-500 focus:border-blood-500 p-2.5 border" placeholder="John Doe" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group Needed</label>
                                        <select name="bloodGroup" required value={formData.bloodGroup} onChange={handleChange} className="w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-blood-500 focus:border-blood-500 p-2.5 border">
                                            <option value="">Select Group</option>
                                            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(g => <option key={g} value={g}>{g}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Units Required</label>
                                        <input type="number" min="1" name="units" required value={formData.units} onChange={handleChange} className="w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-blood-500 focus:border-blood-500 p-2.5 border" placeholder="e.g. 2" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Urgency Level</label>
                                        <select name="urgency" value={formData.urgency} onChange={handleChange} className="w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-blood-500 focus:border-blood-500 p-2.5 border text-gray-700">
                                            <option value="Low">Low - Within a week</option>
                                            <option value="Medium">Medium - Within 48 hours</option>
                                            <option value="High">High - Within 24 hours</option>
                                            <option value="Critical">Critical - Immediate</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Location & Time */}
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-4 flex items-center gap-2">
                                    <MapPin className="h-5 w-5 text-blood-600" /> Location & Timing
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Hospital / Bank Name</label>
                                        <input type="text" name="hospital" required value={formData.hospital} onChange={handleChange} className="w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-blood-500 focus:border-blood-500 p-2.5 border" placeholder="e.g. Apollo Hospital, City Center" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">City / Pincode</label>
                                        <input type="text" name="city" required value={formData.city} onChange={handleChange} className="w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-blood-500 focus:border-blood-500 p-2.5 border" placeholder="e.g. Mumbai or 400001" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Date Needed</label>
                                        <div className="relative">
                                            <input type="date" name="dateNeeded" required value={formData.dateNeeded} onChange={handleChange} className="w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-blood-500 focus:border-blood-500 p-2.5 border pl-10" />
                                            <Calendar className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>

                        <div className="mt-10 pt-6 border-t border-gray-100 flex items-center justify-end gap-4">
                            <button type="button" onClick={() => navigate(-1)} className="px-6 py-3 font-medium text-gray-600 hover:text-gray-900 transition-colors">
                                Cancel
                            </button>
                            <button type="submit" className="px-8 py-3 bg-blood-600 text-white font-bold rounded-lg hover:bg-blood-700 focus:ring-4 focus:ring-blood-200 transition-all shadow-md">
                                Post Request
                            </button>
                        </div>
                    </form>

                </div>
            </div>
        </div>
    );
};

export default RequestBlood;
