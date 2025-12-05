import React, { useRef, useLayoutEffect } from 'react';

// Simple scroll reveal using Intersection Observer (no GSAP required)
const ScrollSection = ({ children, className }) => {
    const el = useRef();

    useLayoutEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (el.current) {
            Array.from(el.current.children).forEach((child) => {
                child.classList.add('scroll-animate');
                observer.observe(child);
            });
        }

        return () => observer.disconnect();
    }, []);

    return (
        <>
            <style>{`
                .scroll-animate {
                    opacity: 0;
                    transform: translateY(30px);
                    transition: opacity 0.6s ease-out, transform 0.6s ease-out;
                }
                .scroll-animate.animate-in {
                    opacity: 1;
                    transform: translateY(0);
                }
            `}</style>
            <div ref={el} className={className}>
                {children}
            </div>
        </>
    );
};

export default ScrollSection;
