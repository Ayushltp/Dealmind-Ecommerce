import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { FiMenu, FiX, FiShoppingCart, FiLogOut } from 'react-icons/fi';
import Button from '../ui/Button';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartCount } = useCart();
    const navigate = useNavigate();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-primary/80 backdrop-blur-lg border-b border-glass-border py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="text-2xl font-futura font-bold text-white tracking-wider flex items-center gap-2">
                    <span className="text-accent">DEAL</span>MIND
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className="text-gray-300 hover:text-accent transition-colors">Home</Link>
                    <Link to="/products" className="text-gray-300 hover:text-accent transition-colors">Products</Link>
                    <Link to="/about" className="text-gray-300 hover:text-accent transition-colors">About Us</Link>
                    <Link to="/contact" className="text-gray-300 hover:text-accent transition-colors">Contact</Link>

                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-gray-400 text-sm">Welcome, {user.name}</span>
                            <Button variant="secondary" onClick={handleLogout} className="!py-2 !px-4 text-sm flex items-center gap-2">
                                <FiLogOut /> Logout
                            </Button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/login" className="text-gray-300 hover:text-white transition-colors">Login</Link>
                            <Link to="/signup">
                                <Button variant="primary" className="!py-2 !px-6 text-sm">Sign Up</Button>
                            </Link>
                        </div>
                    )}

                    <button className="text-white hover:text-accent transition-colors relative">
                        <FiShoppingCart size={24} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-accent text-primary text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">{cartCount}</span>
                        )}
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-secondary/95 backdrop-blur-xl border-b border-glass-border overflow-hidden"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            <Link to="/" className="text-gray-300 hover:text-accent" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                            <Link to="/products" className="text-gray-300 hover:text-accent" onClick={() => setIsMobileMenuOpen(false)}>Products</Link>
                            <Link to="/about" className="text-gray-300 hover:text-accent" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
                            <Link to="/contact" className="text-gray-300 hover:text-accent" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
                            <hr className="border-gray-700" />
                            {user ? (
                                <>
                                    <span className="text-gray-400">Signed in as {user.name}</span>
                                    <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="text-red-400 text-left">Logout</button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="text-gray-300" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
                                    <Link to="/signup" className="text-accent font-bold" onClick={() => setIsMobileMenuOpen(false)}>Sign Up</Link>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
