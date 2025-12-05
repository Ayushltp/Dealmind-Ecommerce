import React from 'react';

// CSS-only animated background (fallback when Three.js is not available)
const Hero3D = () => {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden">
            {/* Animated gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900"></div>

            {/* Floating orbs - CSS animations */}
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

            {/* Stars effect */}
            <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(2px 2px at 20px 30px, white, transparent),
                                  radial-gradient(2px 2px at 40px 70px, rgba(255,255,255,0.8), transparent),
                                  radial-gradient(1px 1px at 90px 40px, white, transparent),
                                  radial-gradient(2px 2px at 160px 120px, rgba(255,255,255,0.9), transparent),
                                  radial-gradient(1px 1px at 230px 80px, white, transparent),
                                  radial-gradient(2px 2px at 300px 150px, rgba(255,255,255,0.7), transparent)`,
                backgroundSize: '400px 300px',
                animation: 'twinkle 5s ease-in-out infinite'
            }}></div>

            {/* Moving gradient overlay */}
            <div
                className="absolute inset-0 opacity-50"
                style={{
                    background: 'linear-gradient(45deg, transparent 30%, rgba(168, 85, 247, 0.1) 50%, transparent 70%)',
                    backgroundSize: '200% 200%',
                    animation: 'gradient-shift 8s ease infinite'
                }}
            ></div>

            <style>{`
                @keyframes twinkle {
                    0%, 100% { opacity: 0.5; }
                    50% { opacity: 1; }
                }
                @keyframes gradient-shift {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
            `}</style>
        </div>
    );
};

export default Hero3D;
