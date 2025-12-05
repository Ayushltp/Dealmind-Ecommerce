/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#0f172a", // Slate 900
                secondary: "#1e293b", // Slate 800
                accent: "#38bdf8", // Sky 400
                "accent-hover": "#0ea5e9", // Sky 500
                glass: "rgba(255, 255, 255, 0.1)",
                "glass-border": "rgba(255, 255, 255, 0.2)",
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                futura: ['Orbitron', 'sans-serif'], // Futuristic font
            },
            keyframes: {
                'gradient-x': {
                    '0%, 100%': {
                        'background-size': '200% 200%',
                        'background-position': 'left center'
                    },
                    '50%': {
                        'background-size': '200% 200%',
                        'background-position': 'right center'
                    },
                },
            },
            animation: {
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'gradient-x': 'gradient-x 15s ease infinite',
            },
        },
    },
    plugins: [],
}
