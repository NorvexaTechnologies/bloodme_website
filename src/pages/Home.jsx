import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Heart, Clock, ShieldCheck, ArrowRight, MapPin } from 'lucide-react';

const Home = () => {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gray-50 pt-16 pb-32">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1615461066841-6116e61058f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
                    <div className="text-center max-w-3xl mx-auto mt-10 md:mt-20">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6"
                        >
                            Every Drop is a <br /><span className="text-blood-600">Lifeline</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed"
                        >
                            Join the fastest-growing blood donation network. Find matched donors nearby in emergencies or volunteer to save lives in your community.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                        >
                            <Link to="/search" className="inline-flex justify-center items-center gap-2 bg-blood-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blood-700 hover:shadow-lg transition-all transform hover:-translate-y-1">
                                <Search className="h-5 w-5" />
                                Find Blood Now
                            </Link>
                            <Link to="/register" className="inline-flex justify-center items-center gap-2 bg-white text-gray-900 border-2 border-gray-200 px-8 py-4 rounded-full font-semibold text-lg hover:border-blood-600 hover:text-blood-600 transition-all transform hover:-translate-y-1">
                                <Heart className="h-5 w-5" />
                                Become a Donor
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* How it Works Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">How BloodMe Works</h2>
                        <p className="mt-4 text-xl text-gray-600">A seamless process to connect donors and recipients</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            {
                                icon: <Search className="h-8 w-8 text-blood-600" />,
                                title: "1. Search or Request",
                                description: "Enter the required blood group and patient location to find nearby eligible donors instantly."
                            },
                            {
                                icon: <Clock className="h-8 w-8 text-blood-600" />,
                                title: "2. Real-time Matching",
                                description: "Our algorithm alerts available donors within a 10km radius ensuring quick response times."
                            },
                            {
                                icon: <MapPin className="h-8 w-8 text-blood-600" />,
                                title: "3. Connect & Donate",
                                description: "Donors accept the request securely and coordinate directly with the hospital or patient's family."
                            }
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow text-center"
                            >
                                <div className="mx-auto bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-sm mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats/Trust Section */}
            <section className="bg-blood-600 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div>
                            <div className="text-4xl font-extrabold mb-2">10k+</div>
                            <div className="text-blood-100 font-medium">Registered Donors</div>
                        </div>
                        <div>
                            <div className="text-4xl font-extrabold mb-2">5k+</div>
                            <div className="text-blood-100 font-medium">Lives Saved</div>
                        </div>
                        <div>
                            <div className="text-4xl font-extrabold mb-2">&lt; 15m</div>
                            <div className="text-blood-100 font-medium">Avg Response Time</div>
                        </div>
                        <div>
                            <ShieldCheck className="h-12 w-12 mx-auto mb-2 text-white opacity-90" />
                            <div className="text-blood-100 font-medium">100% Secure</div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;
