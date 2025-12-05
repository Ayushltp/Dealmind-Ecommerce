import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/NavBar';
import Footer from '../components/layout/Footer';
import ProductCard from '../components/product/ProductCard';
import Button from '../components/ui/Button';
import { FiArrowRight, FiZap, FiShield, FiCpu } from 'react-icons/fi';
import Hero3D from '../components/home/Hero3D';
import ScrollSection from '../components/ui/ScrollSection';

const HomePage = () => {
    // Mock Data for Display
    const featuredProducts = [
        {
            _id: '1',
            name: 'Cyberpunk Headset X1',
            price: 299,
            description: 'Immersive audio experience with active noise cancellation and holographic soundstage.',
            images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'],
            category: 'Audio',
            stock: 15,
            negotiationEnabled: true
        },
        {
            _id: '2',
            name: 'Neon Smartwatch Pro',
            price: 450,
            description: 'Track your vitals in style with this ultra-bright OLED display smartwatch.',
            images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80'],
            category: 'Wearables',
            stock: 8,
            negotiationEnabled: true
        },
        {
            _id: '3',
            name: 'Quantum Mechanical Keyboard',
            price: 180,
            description: 'Tactile feedback like never before. RGB lighting with 16 million colors.',
            images: ['https://images.unsplash.com/photo-1587829741301-dc798b91a603?w=800&q=80'],
            category: 'Peripherals',
            stock: 20,
            negotiationEnabled: false
        }
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-purple-500 selection:text-white">
            <Navbar />

            {/* Hero Section with 3D Background */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <Hero3D />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/50 to-slate-950 pointer-events-none"></div>

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <ScrollSection>
                        <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight tracking-tight">
                            Future of <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 animate-gradient-x">
                                Negotiation
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
                            Experience the next generation of e-commerce. AI-powered deals, immersive 3D shopping, and premium tech.
                        </p>
                        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                            <Link to="/products">
                                <Button variant="primary" className="text-lg px-8 py-4 rounded-full shadow-[0_0_20px_rgba(168,85,247,0.5)] hover:shadow-[0_0_40px_rgba(168,85,247,0.8)] transition-all duration-300 transform hover:-translate-y-1">
                                    Start Shopping <FiArrowRight className="inline ml-2" />
                                </Button>
                            </Link>
                            <Button variant="secondary" className="text-lg px-8 py-4 rounded-full border border-gray-700 hover:bg-gray-800 transition-all">
                                Watch Demo
                            </Button>
                        </div>
                    </ScrollSection>
                </div>
            </section>

            {/* Features Section - Glassmorphism */}
            <section className="py-32 relative">
                <div className="container mx-auto px-6">
                    <ScrollSection>
                        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
                            Why Choose <span className="text-purple-400">DealMind?</span>
                        </h2>
                    </ScrollSection>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            { icon: FiZap, title: "AI Negotiation", desc: "Our smart AI negotiates the best price for you in real-time." },
                            { icon: FiShield, title: "Secure Transactions", desc: "Bank-grade security ensures your payments are always safe." },
                            { icon: FiCpu, title: "Next-Gen Tech", desc: "Curated collection of the latest and greatest gadgets." }
                        ].map((feature, index) => (
                            <ScrollSection key={index} className="h-full">
                                <div className="h-full p-8 rounded-3xl bg-slate-900/50 backdrop-blur-xl border border-slate-800 hover:border-purple-500/50 transition-all duration-500 group hover:bg-slate-800/50">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                        <feature.icon className="text-3xl text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4 group-hover:text-purple-400 transition-colors">{feature.title}</h3>
                                    <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                                </div>
                            </ScrollSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories Section - Parallax Style Cards */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <ScrollSection>
                        <h2 className="text-4xl font-bold mb-12">Shop by Category</h2>
                    </ScrollSection>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {['Audio', 'Wearables', 'Gaming'].map((cat, index) => (
                            <ScrollSection key={index}>
                                <div className="relative h-80 rounded-3xl overflow-hidden cursor-pointer group">
                                    <div className={`absolute inset-0 bg-gradient-to-br ${index === 0 ? 'from-blue-900' : index === 1 ? 'from-purple-900' : 'from-emerald-900'} to-slate-950 opacity-90 transition-opacity duration-500 group-hover:opacity-100`}></div>

                                    {/* Abstract shapes for visual interest */}
                                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>

                                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                                        <h3 className="text-3xl font-bold text-white mb-2 transform group-hover:-translate-y-2 transition-transform duration-300">{cat}</h3>
                                        <span className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">Explore Collection &rarr;</span>
                                    </div>
                                </div>
                            </ScrollSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products - Horizontal Scroll Feel */}
            <section className="py-32 bg-slate-900/30">
                <div className="container mx-auto px-6">
                    <div className="flex justify-between items-end mb-16">
                        <ScrollSection>
                            <h2 className="text-4xl font-bold">Trending Now</h2>
                            <p className="text-purple-400 mt-2">Top picks for you this week</p>
                        </ScrollSection>
                        <Button variant="outline" className="hidden md:block border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white">View All Products</Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {featuredProducts.map(product => (
                            <ScrollSection key={product._id}>
                                <div className="transform hover:-translate-y-2 transition-transform duration-300">
                                    <ProductCard product={product} />
                                </div>
                            </ScrollSection>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default HomePage;
