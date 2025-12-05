import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import { X, Send, Bot, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAuthStore from '../store/useAuthStore';

const ChatModal = ({ product, onClose }) => {
    const { user } = useAuthStore();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [socket, setSocket] = useState(null);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        const socketUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';
        const newSocket = io(`${socketUrl}/negotiation`);
        setSocket(newSocket);

        newSocket.emit('join_room', product._id);

        newSocket.on('negotiation_response', (response) => {
            setMessages(prev => [...prev, {
                sender: 'bot',
                text: response.message,
                offer: response.counterOffer,
                status: response.status,
                accepted: response.accepted
            }]);
        });

        // Initial greeting
        setMessages([{
            sender: 'bot',
            text: `Hello! I'm the AI agent for ${product.name}. The listed price is $${product.price}. Feel free to make an offer!`
        }]);

        return () => newSocket.disconnect();
    }, [product]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const offerMatch = input.match(/\d+/);
        const offer = offerMatch ? parseInt(offerMatch[0]) : 0;

        const userMsg = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);

        if (socket) {
            socket.emit('negotiate', {
                productId: product._id,
                userId: user?._id || 'guest',
                userOffer: offer,
                message: input
            });
        }
        setInput('');
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-2xl w-full max-w-lg flex flex-col h-[650px] shadow-2xl overflow-hidden"
            >
                {/* Header */}
                <div className="p-4 border-b flex justify-between items-center bg-gradient-to-r from-primary to-blue-600 text-white">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                            <Bot size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">{product.name}</h3>
                            <p className="text-xs text-blue-100 opacity-90">AI Negotiation Assistant</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition"><X size={20} /></button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                    {messages.map((msg, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.sender === 'user' ? 'bg-gray-200' : 'bg-primary/10 text-primary'
                                    }`}>
                                    {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                                </div>

                                <div className={`p-3 rounded-2xl shadow-sm ${msg.sender === 'user'
                                        ? 'bg-primary text-white rounded-tr-none'
                                        : 'bg-white border border-gray-100 text-gray-800 rounded-tl-none'
                                    }`}>
                                    <p className="text-sm leading-relaxed">{msg.text}</p>
                                    {msg.offer && (
                                        <div className={`mt-3 p-2 rounded-lg text-xs font-bold flex justify-between items-center ${msg.accepted ? 'bg-green-100 text-green-700' : 'bg-blue-50 text-blue-700'
                                            }`}>
                                            <span>{msg.accepted ? 'Offer Accepted!' : 'Counter Offer:'}</span>
                                            <span className="text-sm">${msg.offer}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 bg-white border-t">
                    <div className="flex gap-2 items-center bg-gray-50 p-2 rounded-xl border focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Make an offer (e.g., 'I'll pay $150')..."
                            className="flex-1 bg-transparent px-2 py-1 focus:outline-none text-sm"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim()}
                            className="p-2 bg-primary text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                    <p className="text-xs text-center text-gray-400 mt-2">
                        AI can make mistakes. Review offers carefully.
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default ChatModal;
