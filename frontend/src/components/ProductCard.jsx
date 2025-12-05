import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ product, onNegotiate }) => {
    const [imgSrc, setImgSrc] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        // Always use the first image from the array, or fallback
        const source = product.images?.[0] || 'https://via.placeholder.com/400x400?text=No+Image';
        setImgSrc(source);
        setIsLoading(true);
        setHasError(false);
    }, [product]);

    const handleLoad = () => {
        setIsLoading(false);
    };

    const handleError = () => {
        setIsLoading(false);
        setHasError(true);
        setImgSrc('https://via.placeholder.com/400x400?text=Product+Image');
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col h-full"
        >
            <Link to={`/products/${product._id}`} className="block relative aspect-square w-full overflow-hidden bg-gray-100">
                {/* Loading Skeleton */}
                {isLoading && (
                    <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                )}

                <img
                    src={imgSrc}
                    alt={product.name}
                    onLoad={handleLoad}
                    onError={handleError}
                    className={`w-full h-full object-cover transition-transform duration-500 hover:scale-110 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
                />

                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold text-gray-600 shadow-sm">
                    {product.category}
                </div>
            </Link>

            <div className="p-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-base font-semibold text-gray-900 line-clamp-1" title={product.name}>
                        {product.name}
                    </h3>
                    <span className="text-base font-bold text-primary whitespace-nowrap ml-2">
                        ${product.price}
                    </span>
                </div>

                <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-grow">
                    {product.description}
                </p>

                <div className="flex justify-between items-center pt-3 border-t border-gray-50 mt-auto">
                    <span className={`text-xs font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                        {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </span>

                    {product.negotiationEnabled && product.stock > 0 && (
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                onNegotiate(product);
                            }}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary rounded-lg hover:bg-primary hover:text-white transition-all duration-300 font-medium text-xs"
                        >
                            <MessageCircle size={14} />
                            Negotiate
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
