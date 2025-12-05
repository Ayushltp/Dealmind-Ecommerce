import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiX, FiSend, FiCpu } from 'react-icons/fi';
import api from '../../api/axiosInstance';
import Button from '../ui/Button';

const NegotiationChat = ({ product, onOfferAccepted }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'bot', text: `Hello! I'm your AI assistant. I can help you get a better deal on the ${product.name}. What's your offer?` }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = input;
        setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
        setInput('');
        setIsTyping(true);

        try {
            // Extract potential number from message for the API
            const offerMatch = userMessage.match(/\d+/);
            const userOffer = offerMatch ? parseInt(offerMatch[0]) : null;

            const res = await api.post('/negotiate-price', {
                productId: product._id,
                message: userMessage,
                userOffer: userOffer
            });

            const { message, counterOffer, accepted, status } = res.data.data;

            setMessages(prev => [...prev, { role: 'bot', text: message }]);

            if (accepted) {
                onOfferAccepted(counterOffer);
            }
        } catch (error) {
            setMessages(prev => [...prev, { role: 'bot', text: "I'm having trouble connecting to the negotiation server. Please try again." }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <>
            {/* Floating Button */}
            {!isOpen && (
                <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-8 right-8 bg-accent text-primary p-4 rounded-full shadow-[0_0_20px_rgba(56,189,248,0.5)] z-40"
                >
                    <FiMessageSquare size={28} />
                </motion.button>
            )}

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.9 }}
                        className="fixed bottom-8 right-8 w-96 h-[500px] bg-secondary/95 backdrop-blur-xl border border-glass-border rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-primary/50 p-4 flex justify-between items-center border-b border-glass-border">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center text-accent">
                                    <FiCpu />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white">DealBot AI</h3>
                                    <span className="text-xs text-green-400 flex items-center gap-1">
                                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> Online
                                    </span>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                                <FiX size={20} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-grow p-4 overflow-y-auto space-y-4 custom-scrollbar">
                            {messages.map((msg, index) => (
                                <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.role === 'user'
                                        ? 'bg-accent text-primary rounded-tr-none'
                                        : 'bg-primary/50 text-gray-200 border border-glass-border rounded-tl-none'
                                        }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-primary/50 p-3 rounded-2xl rounded-tl-none border border-glass-border flex gap-1">
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="p-4 bg-primary/30 border-t border-glass-border">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Type your offer..."
                                    className="flex-grow bg-primary/50 border border-glass-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent text-sm"
                                />
                                <button
                                    onClick={handleSend}
                                    className="bg-accent text-primary p-2 rounded-lg hover:bg-accent-hover transition-colors"
                                >
                                    <FiSend size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default NegotiationChat;
