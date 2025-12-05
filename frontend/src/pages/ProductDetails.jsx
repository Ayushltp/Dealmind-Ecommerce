import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, ShoppingCart, Star, ChevronLeft, ChevronRight, ArrowLeft, Truck, Shield, Package } from 'lucide-react';
import api from '../api/axiosInstance';
import NegotiationChatModal from '../components/product/NegotiationChatModal';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [mainImage, setMainImage] = useState('');
    const [showChat, setShowChat] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await api.get(`/products/${id}`);
                const data = res.data.data;
                setProduct(data);
                // Ensure we use the images array, fallback to empty array if undefined
                const imgs = data.images || [];
                if (imgs.length > 0) {
                    setMainImage(imgs[0]);
                } else if (data.image) {
                    setMainImage(data.image);
                } else {
                    setMainImage('https://via.placeholder.com/600x600?text=No+Image');
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 gap-4">
                <h2 className="text-2xl font-bold text-gray-800">Product not found</h2>
                <button onClick={() => navigate('/products')} className="text-primary hover:underline font-medium">
                    Back to Products
                </button>
            </div>
        );
    }

    const images = product.images && product.images.length > 0
        ? product.images
        : [product.image || 'https://via.placeholder.com/600x600?text=No+Image'];

    const handleNextImage = () => {
        const currentIndex = images.indexOf(mainImage);
        const nextIndex = (currentIndex + 1) % images.length;
        setMainImage(images[nextIndex]);
    };

    const handlePrevImage = () => {
        const currentIndex = images.indexOf(mainImage);
        const prevIndex = (currentIndex - 1 + images.length) % images.length;
        setMainImage(images[prevIndex]);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <button
                    onClick={() => navigate('/products')}
                    className="flex items-center gap-2 text-gray-600 hover:text-primary mb-6 transition-colors font-medium"
                >
                    <ArrowLeft size={20} />
                    Back to Products
                </button>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">

                        {/* --- Image Gallery --- */}
                        <div className="p-6 lg:p-8 bg-gray-50/50 flex flex-col gap-6">
                            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100 group">
                                <AnimatePresence mode="wait">
                                    <motion.img
                                        key={mainImage}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        src={mainImage}
                                        alt={product.name}
                                        className="w-full h-full object-contain p-4 cursor-zoom-in"
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = 'https://via.placeholder.com/600x600?text=Image+Error';
                                        }}
                                    />
                                </AnimatePresence>

                                {images.length > 1 && (
                                    <>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg text-gray-700 hover:text-primary hover:bg-white transition-all opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0"
                                        >
                                            <ChevronLeft size={24} />
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleNextImage(); }}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg text-gray-700 hover:text-primary hover:bg-white transition-all opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0"
                                        >
                                            <ChevronRight size={24} />
                                        </button>
                                    </>
                                )}
                            </div>

                            {/* Thumbnails */}
                            {images.length > 1 && (
                                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide px-1">
                                    {images.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setMainImage(img)}
                                            className={`relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${mainImage === img
                                                ? 'border-primary ring-2 ring-primary/20 shadow-md scale-105'
                                                : 'border-transparent hover:border-gray-300 opacity-70 hover:opacity-100'
                                                }`}
                                        >
                                            <img
                                                src={img}
                                                alt={`Thumbnail ${idx + 1}`}
                                                className="w-full h-full object-cover"
                                                onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=Error'; }}
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* --- Product Info --- */}
                        <div className="p-6 lg:p-10 flex flex-col">
                            <div className="mb-1">
                                <span className="text-primary font-bold tracking-wider text-sm uppercase bg-primary/5 px-3 py-1 rounded-full">
                                    {product.category}
                                </span>
                            </div>

                            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-4 mb-2 leading-tight">
                                {product.name}
                            </h1>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="flex items-center gap-1 text-yellow-400">
                                    <Star fill="currentColor" size={20} />
                                    <Star fill="currentColor" size={20} />
                                    <Star fill="currentColor" size={20} />
                                    <Star fill="currentColor" size={20} />
                                    <Star fill="currentColor" size={20} className="text-gray-300" />
                                    <span className="text-gray-500 text-sm font-medium ml-2">(4.0 Rating)</span>
                                </div>
                                <span className="text-gray-300">|</span>
                                <span className={`text-sm font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                    {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                                </span>
                            </div>

                            <div className="flex items-baseline gap-3 mb-8">
                                <span className="text-4xl font-bold text-gray-900">${product.price}</span>
                                <span className="text-xl text-gray-400 line-through">${Math.floor(product.price * 1.25)}</span>
                                <span className="text-green-600 text-sm font-bold bg-green-50 px-2 py-1 rounded">
                                    20% OFF
                                </span>
                            </div>

                            <p className="text-gray-600 leading-relaxed text-lg mb-8 border-b border-gray-100 pb-8">
                                {product.description}
                            </p>

                            {/* Features / Benefits */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                                <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
                                    <Truck className="text-primary mb-2" size={24} />
                                    <span className="font-semibold text-gray-900 text-sm">Free Shipping</span>
                                    <span className="text-xs text-gray-500">On orders over $100</span>
                                </div>
                                <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
                                    <Shield className="text-primary mb-2" size={24} />
                                    <span className="font-semibold text-gray-900 text-sm">2 Year Warranty</span>
                                    <span className="text-xs text-gray-500">Full coverage</span>
                                </div>
                                <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
                                    <Package className="text-primary mb-2" size={24} />
                                    <span className="font-semibold text-gray-900 text-sm">Easy Returns</span>
                                    <span className="text-xs text-gray-500">30 Day Policy</span>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="mt-auto flex flex-col sm:flex-row gap-4">
                                <button className="flex-1 py-4 px-6 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                                    <ShoppingCart size={20} />
                                    Add to Cart
                                </button>

                                {product.negotiationEnabled && (
                                    <button
                                        onClick={() => setShowChat(true)}
                                        className="flex-1 py-4 px-6 bg-primary text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2"
                                    >
                                        <MessageCircle size={20} />
                                        Negotiate Price
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {showChat && (
                <NegotiationChatModal
                    product={product}
                    onClose={() => setShowChat(false)}
                    onOfferAccepted={(newPrice) => {
                        // Optional: update displayed price or show success message
                        console.log("Offer accepted:", newPrice);
                    }}
                />
            )}
        </div>
    );
};

export default ProductDetails;
