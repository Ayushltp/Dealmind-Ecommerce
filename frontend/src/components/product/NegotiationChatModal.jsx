import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageSquare } from 'lucide-react';
import { negotiatePrice } from '../../api/negotiation';

const NegotiationChatModal = ({ product, onClose, onOfferAccepted }) => {
    const [messages, setMessages] = useState([
        { role: 'bot', text: `Hello! I'm here to negotiate the price for ${product.name}. What's your offer?` }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = input;
        const newMessages = [...messages, { role: 'user', text: userMessage }];
        setMessages(newMessages);
        setInput('');
        setIsTyping(true);

        try {
            // Extract number from input for offerPrice
            const match = userMessage.match(/\d+/);
            const offerPrice = match ? parseInt(match[0]) : null;

            if (!product._id) {
                throw new Error("Invalid Product ID");
            }

            const data = await negotiatePrice(product._id, offerPrice, newMessages);

            if (data.success) {
                setMessages(prev => [...prev, { role: 'bot', text: data.botMessage }]);

                if (data.finalAction === 'deal_locked' && data.finalOffer) {
                    if (onOfferAccepted) {
                        onOfferAccepted(data.finalOffer);
                    }
                }
            } else {
                setMessages(prev => [...prev, { role: 'bot', text: data.message || "Something went wrong." }]);
            }
        } catch (error) {
            console.error("Negotiation error:", error);
            setMessages(prev => [...prev, { role: 'bot', text: error.message || "Network error. Please try again." }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className="bg-[#0A0F1F] rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col h-[600px] border border-[#00D1FF]/30"
                    onClick={e => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-[#00D1FF]/20 to-[#0A0F1F] p-4 flex justify-between items-center border-b border-[#00D1FF]/30">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#00D1FF]/20 rounded-full flex items-center justify-center text-[#00D1FF]">
                                <MessageSquare size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-white">AI Negotiator</h3>
                                <p className="text-xs text-[#00D1FF]">Online</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-grow overflow-y-auto p-4 space-y-4 custom-scrollbar">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[80%] p-3 rounded-2xl text-sm font-medium shadow-lg ${msg.role === 'user'
                                        ? 'bg-[#00D1FF] text-black rounded-br-none'
                                        : 'bg-[#FFD93D] text-black rounded-bl-none'
                                        }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-[#FFD93D] p-3 rounded-2xl rounded-bl-none flex gap-1 items-center shadow-lg">
                                    <div className="w-2 h-2 bg-black/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <div className="w-2 h-2 bg-black/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <div className="w-2 h-2 bg-black/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-4 bg-[#0A0F1F] border-t border-[#00D1FF]/30">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Type your offer..."
                                className="flex-grow px-4 py-3 bg-[#00D1FF]/10 border border-[#00D1FF]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00D1FF]/50 text-white placeholder-[#00D1FF]/50 transition-all"
                                disabled={isTyping}
                            />
                            <button
                                onClick={handleSend}
                                disabled={!input.trim() || isTyping}
                                className="p-3 bg-[#00D1FF] text-black rounded-xl hover:bg-[#00D1FF]/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg shadow-[#00D1FF]/20 font-bold"
                            >
                                <Send size={20} />
                            </button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default NegotiationChatModal;
