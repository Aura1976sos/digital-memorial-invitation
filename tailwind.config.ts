import type { Config } from 'tailwindcss';

const config: Config = {
    darkMode: 'class',
    content: [
        './app/**/*.{js,ts,jsx,tsx}',
        './components/**/*.{js,ts,jsx,tsx}',
        './lib/**/*.{js,ts,jsx,tsx}'
    ],
    theme: {
        extend: {
            boxShadow: {
                soft: '0 30px 80px rgba(86, 35, 76, 0.12)',
                glow: '0 0 0 1px rgba(255,255,255,0.08), 0 20px 60px rgba(80, 35, 75, 0.12)'
            },
            backgroundImage: {
                flourish: 'radial-gradient(circle at top left, rgba(246,230,235,0.52), transparent 30%), radial-gradient(circle at bottom right, rgba(217,179,214,0.24), transparent 28%)'
            },
            animation: {
                float: 'float 6s ease-in-out infinite',
                shimmer: 'shimmer 2.8s linear infinite'
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' }
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' }
                }
            }
        }
    },
    plugins: []
};

export default config;
