import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-secondary border-t border-glass-border pt-16 pb-8 mt-20">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <h3 className="text-2xl font-futura font-bold text-white mb-4"><span className="text-accent">DEAL</span>MIND</h3>
                        <p className="text-gray-400 leading-relaxed">
                            The future of e-commerce negotiation. Experience AI-driven deals and premium products at the best prices.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Home</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Shop All</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">About Us</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Support</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Shipping Policy</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Returns & Refunds</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">FAQ</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Stay Updated</h4>
                        <p className="text-gray-400 mb-4">Subscribe for exclusive deals and AI tips.</p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-primary/50 border border-glass-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent w-full"
                            />
                            <button className="bg-accent text-primary font-bold px-4 py-2 rounded-lg hover:bg-accent-hover transition-colors">
                                Go
                            </button>
                        </div>
                        <div className="flex gap-4 mt-6">
                            <a href="#" className="text-gray-400 hover:text-accent transition-colors text-xl"><FaFacebook /></a>
                            <a href="#" className="text-gray-400 hover:text-accent transition-colors text-xl"><FaTwitter /></a>
                            <a href="#" className="text-gray-400 hover:text-accent transition-colors text-xl"><FaInstagram /></a>
                            <a href="#" className="text-gray-400 hover:text-accent transition-colors text-xl"><FaLinkedin /></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center">
                    <p className="text-gray-500">© {new Date().getFullYear()} DealMind. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
