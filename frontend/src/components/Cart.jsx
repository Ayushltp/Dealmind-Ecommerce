import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiTrash2, FiMinus, FiPlus, FiArrowRight, FiShoppingBag, FiCheckCircle } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import Button from './ui/Button.jsx';
import api from '../api/axiosInstance';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal, cartSavings, clearCart } = useCart();
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const navigate = useNavigate();

    const handleCheckout = async () => {
        if (cart.length === 0) return;

        setIsCheckingOut(true);
        try {
            const orderData = {
                items: cart.map(item => ({
                    product: item._id,
                    quantity: item.quantity,
                    price: item.price
                })),
                totalAmount: cartTotal,
                shippingAddress: {
                    address: "123 Demo St",
                    city: "Tech City",
                    postalCode: "12345",
                    country: "Virtual Land"
                },
                paymentMethod: "Credit Card"
            };

            const res = await api.post('/orders', orderData);

            if (res.data.success) {
                clearCart();
                alert('Order placed successfully! Order ID: ' + res.data.data._id);
                navigate('/');
            }
        } catch (error) {
            console.error("Checkout failed:", error);
            alert('Checkout failed. Please try again.');
        } finally {
            setIsCheckingOut(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center text-center px-4 py-20 min-h-[60vh]">
                <div className="w-24 h-24 bg-secondary/30 rounded-full flex items-center justify-center mb-6 text-gray-400">
                    <FiShoppingBag size={40} />
                </div>
                <h2 className="text-3xl font-bold mb-4 font-futura text-white">Your Cart is Empty</h2>
                <p className="text-gray-400 mb-8 max-w-md">Looks like you haven't added anything to your cart yet. Explore our products and find the best deals!</p>
                <Link to="/products">
                    <Button variant="primary">Start Shopping</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto max-w-6xl px-4 py-8 pt-24">
            <h1 className="text-4xl font-bold mb-8 font-futura text-white">Your Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-6">
                    {cart.map((item) => (
                        <motion.div
                            key={item._id}
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-secondary/20 border border-glass-border rounded-xl p-4 flex gap-6 items-start sm:items-center"
                        >
                            <div className="w-24 h-24 bg-white rounded-lg overflow-hidden flex-shrink-0 p-2">
                                <img
                                    src={item.images && item.images.length > 0 ? item.images[0] : item.image}
                                    alt={item.name}
                                    className="w-full h-full object-contain"
                                />
                            </div>

                            <div className="flex-grow">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="font-bold text-lg text-white">{item.name}</h3>
                                        <p className="text-sm text-gray-400">{item.brand}</p>
                                        <p className="text-xs text-green-400 flex items-center gap-1 mt-1">
                                            <FiCheckCircle /> In Stock
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item._id)}
                                        className="text-gray-500 hover:text-red-500 transition-colors p-2"
                                        aria-label="Remove item"
                                    >
                                        <FiTrash2 size={18} />
                                    </button>
                                </div>

                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mt-4">
                                    <div className="flex items-center gap-3 bg-primary/50 rounded-lg p-1 border border-glass-border">
                                        <button
                                            onClick={() => updateQuantity(item._id, 'dec')}
                                            className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-md transition-colors text-white"
                                            disabled={item.quantity <= 1}
                                            aria-label="Decrease quantity"
                                        >
                                            <FiMinus size={14} />
                                        </button>
                                        <span className="font-bold w-8 text-center text-white">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item._id, 'inc')}
                                            className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-md transition-colors text-white"
                                            aria-label="Increase quantity"
                                        >
                                            <FiPlus size={14} />
                                        </button>
                                    </div>

                                    <div className="text-right">
                                        <div className="flex items-baseline gap-2 justify-end">
                                            <span className="text-xl font-bold text-accent">₹{item.price.toLocaleString()}</span>
                                            {item.strikePrice && (
                                                <span className="text-sm text-gray-500 line-through">₹{item.strikePrice.toLocaleString()}</span>
                                            )}
                                        </div>
                                        {item.discount && (
                                            <div className="text-xs text-green-400 font-bold">
                                                {item.discount}% OFF
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-secondary/20 border border-glass-border rounded-xl p-6 sticky top-28">
                        <h3 className="text-xl font-bold mb-6 text-white">Order Summary</h3>

                        <div className="space-y-4 mb-6 border-b border-glass-border pb-6">
                            <div className="flex justify-between text-gray-300">
                                <span>Subtotal ({cart.length} items)</span>
                                <span>₹{cartTotal.toLocaleString()}</span>
                            </div>
                            {cartSavings > 0 && (
                                <div className="flex justify-between text-green-400">
                                    <span>Total Savings</span>
                                    <span>-₹{cartSavings.toLocaleString()}</span>
                                </div>
                            )}
                            <div className="flex justify-between text-gray-300">
                                <span>Delivery Charges</span>
                                <span className="text-green-400">₹49</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center mb-8">
                            <span className="text-lg font-bold text-white">Total Amount</span>
                            <span className="text-3xl font-bold text-accent font-futura">
                                ₹{(cartTotal + 49).toLocaleString()}
                            </span>
                        </div>

                        <Button
                            variant="primary"
                            className="w-full py-4 text-lg flex justify-center items-center gap-2"
                            onClick={handleCheckout}
                            disabled={isCheckingOut}
                        >
                            {isCheckingOut ? 'Processing...' : (
                                <>Checkout <FiArrowRight /></>
                            )}
                        </Button>

                        <p className="text-xs text-gray-500 text-center mt-4">
                            Secure Checkout powered by DealMind
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
