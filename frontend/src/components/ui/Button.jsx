import { motion } from 'framer-motion';

const Button = ({ children, onClick, type = 'button', variant = 'primary', className = '' }) => {
    const baseStyle = "px-6 py-3 rounded-lg font-bold transition-all duration-300 backdrop-blur-md border border-glass-border relative overflow-hidden group";

    const variants = {
        primary: "bg-accent/20 text-accent hover:bg-accent/40 hover:shadow-[0_0_20px_rgba(56,189,248,0.5)]",
        secondary: "bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white",
        danger: "bg-red-500/20 text-red-400 hover:bg-red-500/40 hover:shadow-[0_0_20px_rgba(239,68,68,0.5)]",
        outline: "border-accent text-accent hover:bg-accent/10"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type={type}
            onClick={onClick}
            className={`${baseStyle} ${variants[variant]} ${className}`}
        >
            <span className="relative z-10">{children}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
        </motion.button>
    );
};

export default Button;
