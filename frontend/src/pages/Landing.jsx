import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, MessageCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Landing = () => {
    return (
        <div className="min-h-[calc(100vh-64px)] bg-light flex flex-col">
            {/* Hero Section */}
            <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
                <div className="max-w-4xl w-full text-center space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-5xl md:text-6xl font-extrabold text-dark tracking-tight mb-4">
                            Smart Shopping with <span className="text-primary">AI Negotiation</span>
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Experience the future of e-commerce. Browse premium products and negotiate prices in real-time with our advanced AI agents.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="grid md:grid-cols-3 gap-6 text-left max-w-3xl mx-auto py-8"
                    >
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-primary mb-4">
                                <ShoppingBag />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Premium Products</h3>
                            <p className="text-gray-500 text-sm">Curated selection of high-quality electronics, fashion, and more.</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center text-secondary mb-4">
                                <MessageCircle />
                            </div>
                            <h3 className="font-bold text-lg mb-2">AI Negotiation</h3>
                            <p className="text-gray-500 text-sm">Chat with our AI to get the best possible price on any item.</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-success mb-4">
                                <ShieldCheck />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Secure Deals</h3>
                            <p className="text-gray-500 text-sm">Safe and transparent transactions with instant confirmation.</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link
                            to="/register"
                            className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-xl font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2"
                        >
                            Get Started
                            <ArrowRight size={20} />
                        </Link>
                        <Link
                            to="/products"
                            className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition flex items-center justify-center gap-2"
                        >
                            Skip & Explore
                        </Link>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Landing;
