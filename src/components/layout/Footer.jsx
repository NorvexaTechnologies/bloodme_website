import React from 'react';
import { Link } from 'react-router-dom';
import { Droplet, Heart, Shield, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 border-t border-gray-800 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    {/* Brand */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2">
                            <svg width="40" height="40" viewBox="0 0 100 100" className="text-blood-500 fill-current">
                                <path d="M50,10 C50,10 20,45 20,65 C20,81.5 33.5,95 50,95 C66.5,95 80,81.5 80,65 C80,45 50,10 50,10 Z" />
                                <path d="M20,60 L35,60 L45,40 L55,80 L65,60 L80,60" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                            </svg>
                            <div className="flex flex-col justify-center">
                                <span className="font-extrabold text-2xl tracking-tight text-white leading-none lowercase">
                                    bloodme.in
                                </span>
                                <span className="text-xs text-gray-400 font-medium tracking-wide leading-none mt-1 lowercase">
                                    every drop counts
                                </span>
                            </div>
                        </Link>
                        <p className="text-gray-400 leading-relaxed max-w-sm mt-4">
                            Connecting life-saving donors with those in urgent need. A secure, fast, and community-driven blood donation platform.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link to="/search" className="text-gray-400 hover:text-white transition-colors">Find Blood</Link></li>
                            <li><Link to="/request" className="text-gray-400 hover:text-white transition-colors">Request Blood</Link></li>
                            <li><Link to="/register" className="text-gray-400 hover:text-white transition-colors">Register as Donor</Link></li>
                            <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start text-gray-400">
                                <MapPin className="h-5 w-5 mr-3 text-blood-500 flex-shrink-0 mt-0.5" />
                                <span>123 Health Avenue, Medical District, City, 10001</span>
                            </li>
                            <li className="flex items-center text-gray-400">
                                <Phone className="h-5 w-5 mr-3 text-blood-500 flex-shrink-0" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center text-gray-400">
                                <Mail className="h-5 w-5 mr-3 text-blood-500 flex-shrink-0" />
                                <span>support@bloodme.in</span>
                            </li>
                        </ul>
                    </div>

                    {/* Trust Indicators */}
                    <div>
                        <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Trust & Security</h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="bg-gray-800 p-2 rounded-full">
                                    <Shield className="h-5 w-5 text-green-400" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-medium text-white">Secure Data</h4>
                                    <p className="text-xs text-gray-400">Your privacy is protected</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="bg-gray-800 p-2 rounded-full">
                                    <Heart className="h-5 w-5 text-blood-500" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-medium text-white">Verified Donors</h4>
                                    <p className="text-xs text-gray-400">Active community</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                    <p>&copy; {new Date().getFullYear()} bloodme.in. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
