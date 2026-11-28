import React, { useState } from 'react';
import { Search, MapPin, Filter, User } from 'lucide-react';

const FindDonors = () => {
    const [searchParams, setSearchParams] = useState({
        bloodGroup: '',
        location: '',
    });

    const mockDonors = [
        { id: 1, name: 'Alex M.', group: 'O+', distance: '1.2 km', lastDonation: '4 months ago' },
        { id: 2, name: 'Linda P.', group: 'O+', distance: '3.4 km', lastDonation: '6 months ago' },
        { id: 3, name: 'James D.', group: 'O-', distance: '5.0 km', lastDonation: '1 year ago' },
    ];

    return (
        <div className="bg-white min-h-screen pt-12 pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header & Search Bar */}
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h1 className="text-3xl font-extrabold text-gray-900 mb-4">Find Compatible Donors</h1>
                    <p className="text-xl text-gray-600">Search our active donor database by location and blood group</p>
                </div>

                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-4 md:p-6 mb-12 transform -translate-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

                        <div className="md:col-span-4 relative border-r border-gray-100 pr-4">
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                                <Filter className="h-3 w-3" /> Blood Group
                            </label>
                            <select
                                className="w-full text-lg font-medium text-gray-900 bg-transparent border-none focus:ring-0 p-0 cursor-pointer"
                                value={searchParams.bloodGroup}
                                onChange={(e) => setSearchParams({ ...searchParams, bloodGroup: e.target.value })}
                            >
                                <option value="">Any Blood Group</option>
                                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(group => (
                                    <option key={group} value={group}>{group}</option>
                                ))}
                            </select>
                        </div>

                        <div className="md:col-span-5 relative border-r border-gray-100 pr-4">
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                                <MapPin className="h-3 w-3" /> Location
                            </label>
                            <input
                                type="text"
                                placeholder="Enter city or zipcode"
                                className="w-full text-lg font-medium text-gray-900 bg-transparent border-none focus:ring-0 p-0 placeholder-gray-300"
                                value={searchParams.location}
                                onChange={(e) => setSearchParams({ ...searchParams, location: e.target.value })}
                            />
                        </div>

                        <div className="md:col-span-3 flex items-end">
                            <button className="w-full h-12 flex justify-center items-center gap-2 bg-blood-600 text-white rounded-xl font-semibold hover:bg-blood-700 transition-colors shadow-sm">
                                <Search className="h-5 w-5" />
                                Search
                            </button>
                        </div>

                    </div>
                </div>

                {/* Results Section */}
                <div className="max-w-4xl mx-auto">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-gray-900">Search Results {searchParams.bloodGroup && <span className="text-blood-600">({searchParams.bloodGroup})</span>}</h2>
                        <span className="text-gray-500">{mockDonors.length} donors found</span>
                    </div>

                    <div className="space-y-4">
                        {mockDonors.map((donor) => (
                            <div key={donor.id} className="bg-white border border-gray-100 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between shadow-sm hover:shadow-md transition-shadow gap-4">

                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 bg-blood-50 text-blood-600 rounded-full flex items-center justify-center font-bold text-xl">
                                        {donor.group}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 flex items-center gap-2">
                                            {donor.name}
                                            <span className="bg-green-100 text-green-800 text-[10px] uppercase font-bold px-2 py-0.5 rounded">Verified</span>
                                        </h3>
                                        <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                                            <MapPin className="h-3 w-3" /> {donor.distance} • Last donated {donor.lastDonation}
                                        </p>
                                    </div>
                                </div>

                                <div className="w-full sm:w-auto">
                                    <button className="w-full sm:w-auto bg-white border border-blood-200 text-blood-700 hover:bg-blood-50 hover:border-blood-300 px-6 py-2.5 rounded-lg font-medium outline-none transition-colors">
                                        Request Direct
                                    </button>
                                </div>

                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default FindDonors;
