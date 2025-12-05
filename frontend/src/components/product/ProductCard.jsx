import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiMessageSquare, FiStar } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import Button from '../ui/Button';
import NegotiationModal from './NegotiationModal';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const [showChat, setShowChat] = useState(false);

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-secondary/50 backdrop-blur-sm border border-glass-border rounded-2xl overflow-hidden group relative"
            >
                {/* Image Container */}
                <div className="h-80 overflow-hidden relative">
                    <Link to={`/product/${product._id}`}>
                        <img
                            src={product.images && product.images.length > 0 ? product.images[0] : product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    </Link>
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-4">
                        <Button variant="primary" onClick={() => addToCart(product)} className="!py-2 !px-4 rounded-full shadow-lg">
                            <FiShoppingCart className="mr-2 inline" /> Add to Cart
                        </Button>
                        {product.negotiationEnabled && (
                            <Button
                                variant="outline"
                                onClick={() => setShowChat(true)}
                                className="!py-2 !px-4 rounded-full bg-black/50 border-white text-white hover:bg-white hover:text-black"
                            >
                                <FiMessageSquare className="mr-2 inline" /> Negotiate
                            </Button>
                        )}
                    </div>

                    {/* Badge */}
                    {product.negotiationEnabled && (
                        <div className="absolute top-4 right-4 bg-accent text-primary text-xs font-bold px-3 py-1 rounded-full">
                            AI Negotiable
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">{product.name}</h3>
                        <span className="text-accent font-futura text-lg">${product.price}</span>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                            <FiStar key={i} className={`w-4 h-4 ${i < (product.rating || 4) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} />
                        ))}
                        <span className="text-xs text-gray-400 ml-1">({product.reviews || 12})</span>
                    </div>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{product.category}</span>
                        <span>{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
                    </div>
                </div>
            </motion.div>

            {showChat && (
                <NegotiationModal
                    product={product}
                    onClose={() => setShowChat(false)}
                    onOfferAccepted={(newPrice) => {
                        console.log("Offer accepted:", newPrice);
                        // In a real app, you might want to update the cart or redirect to checkout with this price
                        addToCart({ ...product, price: newPrice });
                        setShowChat(false);
                    }}
                />
            )}
        </>
    );
};

export default ProductCard;
