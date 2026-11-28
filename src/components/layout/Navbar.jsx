import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Droplet, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <svg width="36" height="36" viewBox="0 0 100 100" className="text-blood-700 fill-current">
                                <path d="M50,10 C50,10 20,45 20,65 C20,81.5 33.5,95 50,95 C66.5,95 80,81.5 80,65 C80,45 50,10 50,10 Z" />
                                <path d="M20,60 L35,60 L45,40 L55,80 L65,60 L80,60" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                            </svg>
                            <div className="flex flex-col justify-center">
                                <span className="font-extrabold text-xl tracking-tight text-blood-700 leading-none lowercase">
                                    bloodme.in
                                </span>
                                <span className="text-[10px] text-gray-500 font-medium tracking-wide leading-none mt-0.5 lowercase">
                                    every drop counts
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/search" className="text-gray-600 hover:text-blood-600 font-medium transition-colors">Find Blood</Link>
                        <Link to="/request" className="text-gray-600 hover:text-blood-600 font-medium transition-colors">Request Blood</Link>

                        <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-200">
                            <Link to="/login" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Login</Link>
                            <Link to="/register" className="bg-blood-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blood-700 transition-colors shadow-sm">
                                Register Now
                            </Link>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden border-t border-gray-100">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white">
                        <Link to="/search" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Find Blood</Link>
                        <Link to="/request" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Request Blood</Link>
                        <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Login</Link>
                        <Link to="/register" className="block px-3 py-2 rounded-md text-base font-medium text-blood-600 hover:bg-blood-50">Register Now</Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
