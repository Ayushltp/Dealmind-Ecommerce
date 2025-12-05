import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiMessageSquare, FiStar, FiCheck, FiShield, FiTruck, FiBox, FiArrowLeft } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';
import api from '../api/axiosInstance';
import NegotiationModal from '../components/product/NegotiationModal';

const ProductDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(0);
    const [showNegotiation, setShowNegotiation] = useState(false);

    useEffect(() => {
        const fetchProductData = async () => {
            setLoading(true);
            try {
                const res = await api.get(`/products/${id}`);
                setProduct(res.data.data);

                // Fetch related products
                if (res.data.data.category) {
                    const relatedRes = await api.get(`/products/related/${res.data.data.category}/${id}`);
                    setRelatedProducts(relatedRes.data.data);
                }
            } catch (error) {
                console.error("Failed to fetch product:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProductData();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-primary text-white">Loading...</div>;
    }

    if (!product) {
        return <div className="min-h-screen flex items-center justify-center bg-primary text-white">Product not found</div>;
    }

    return (
        <div className="min-h-screen bg-primary text-white pt-24 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Breadcrumb / Back */}
                <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-accent mb-8 transition-colors">
                    <FiArrowLeft /> Back to Products
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <div className="aspect-square bg-white rounded-2xl overflow-hidden flex items-center justify-center p-4 border border-glass-border relative group">
                            <img
                                src={product.images[activeImage]}
                                alt={product.name}
                                className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110"
                            />
                        </div>
                        <div className="grid grid-cols-6 gap-2">
                            {product.images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImage(idx)}
                                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-accent opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
                                        } bg-white p-1`}
                                >
                                    <img src={img} alt="" className="w-full h-full object-contain" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-sm font-bold text-accent tracking-wider uppercase mb-2">{product.brand}</h2>
                            <h1 className="text-3xl md:text-4xl font-bold mb-2">{product.name}</h1>

                            <div className="flex items-center gap-4 mb-4">
                                <div className="flex items-center gap-1 bg-green-600 px-2 py-1 rounded text-sm font-bold">
                                    {product.rating} <FiStar className="fill-current" />
                                </div>
                                <span className="text-gray-400 text-sm">{product.reviews} Ratings & Reviews</span>
                            </div>
                        </div>

                        <div className="border-t border-b border-glass-border py-6 space-y-2">
                            <div className="flex items-baseline gap-4">
                                <span className="text-4xl font-bold text-white">₹{product.price.toLocaleString()}</span>
                                {product.strikePrice && (
                                    <>
                                        <span className="text-xl text-gray-500 line-through">₹{product.strikePrice.toLocaleString()}</span>
                                        <span className="text-green-400 font-bold">{product.discount}% OFF</span>
                                    </>
                                )}
                            </div>
                            <p className="text-sm text-gray-400">Inclusive of all taxes</p>
                        </div>

                        {/* Offers / Badges */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="flex flex-col items-center text-center gap-2 p-3 bg-secondary/20 rounded-xl border border-glass-border">
                                <FiShield className="text-accent" size={24} />
                                <span className="text-xs text-gray-300">{product.warranty}</span>
                            </div>
                            <div className="flex flex-col items-center text-center gap-2 p-3 bg-secondary/20 rounded-xl border border-glass-border">
                                <FiCheck className="text-accent" size={24} />
                                <span className="text-xs text-gray-300">100% Authentic</span>
                            </div>
                            <div className="flex flex-col items-center text-center gap-2 p-3 bg-secondary/20 rounded-xl border border-glass-border">
                                <FiTruck className="text-accent" size={24} />
                                <span className="text-xs text-gray-300">Free Delivery</span>
                            </div>
                            <div className="flex flex-col items-center text-center gap-2 p-3 bg-secondary/20 rounded-xl border border-glass-border">
                                <FiBox className="text-accent" size={24} />
                                <span className="text-xs text-gray-300">{product.returnPolicy}</span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button
                                variant="primary"
                                className="flex-1 py-4 text-lg flex items-center justify-center gap-2"
                                onClick={() => addToCart(product)}
                            >
                                <FiShoppingCart /> Add to Cart
                            </Button>
                            {product.negotiationEnabled && (
                                <Button
                                    variant="outline"
                                    className="flex-1 py-4 text-lg flex items-center justify-center gap-2 border-accent text-accent hover:bg-accent hover:text-primary"
                                    onClick={() => setShowNegotiation(true)}
                                >
                                    <FiMessageSquare /> Negotiate Price
                                </Button>
                            )}
                        </div>

                        {/* Seller Info */}
                        <div className="bg-secondary/10 p-4 rounded-xl border border-glass-border mt-4">
                            <p className="text-sm text-gray-300">Sold by <span className="font-bold text-white">{product.seller}</span> and Fulfilled by DealMind.</p>
                        </div>

                        {/* Description */}
                        <div className="pt-6">
                            <h3 className="text-xl font-bold mb-4">Product Description</h3>
                            <p className="text-gray-300 leading-relaxed whitespace-pre-line">{product.description}</p>
                        </div>

                        {/* Specs */}
                        {product.specs && Object.keys(product.specs).length > 0 && (
                            <div className="pt-6">
                                <h3 className="text-xl font-bold mb-4">Specifications</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {Object.entries(product.specs).map(([key, value]) => (
                                        <div key={key} className="flex justify-between border-b border-glass-border pb-2">
                                            <span className="text-gray-400">{key}</span>
                                            <span className="font-medium">{value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Features */}
                        {product.features && product.features.length > 0 && (
                            <div className="pt-6">
                                <h3 className="text-xl font-bold mb-4">Key Features</h3>
                                <ul className="list-disc list-inside space-y-2 text-gray-300">
                                    {product.features.map((feature, idx) => (
                                        <li key={idx}>{feature}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className="border-t border-glass-border pt-12">
                        <h3 className="text-2xl font-bold mb-8">Similar Products</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {relatedProducts.map((related) => (
                                <Link to={`/product/${related._id}`} key={related._id} className="group bg-secondary/20 rounded-xl overflow-hidden border border-glass-border hover:border-accent transition-all">
                                    <div className="aspect-square bg-white p-4 flex items-center justify-center overflow-hidden">
                                        <img
                                            src={related.images[0]}
                                            alt={related.name}
                                            className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </div>
                                    <div className="p-4">
                                        <h4 className="font-bold text-white truncate mb-1">{related.name}</h4>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-accent font-bold">₹{related.price.toLocaleString()}</span>
                                            {related.strikePrice && (
                                                <span className="text-xs text-gray-500 line-through">₹{related.strikePrice.toLocaleString()}</span>
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {showNegotiation && (
                <NegotiationModal
                    product={product}
                    onClose={() => setShowNegotiation(false)}
                    onOfferAccepted={(finalPrice) => {
                        addToCart({ ...product, price: finalPrice });
                        setShowNegotiation(false);
                    }}
                />
            )}
        </div>
    );
};

export default ProductDetailsPage;
