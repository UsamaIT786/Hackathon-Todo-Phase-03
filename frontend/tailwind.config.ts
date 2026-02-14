import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6366F1', // Indigo 500
          light: '#818CF8',   // Indigo 400
          dark: '#4338CA',    // Indigo 700
          glow: 'rgba(99, 102, 241, 0.4)',
        },
        secondary: {
          DEFAULT: '#10B981', // Emerald 500
          light: '#34D399',   // Emerald 400
          dark: '#059669',    // Emerald 600
          glow: 'rgba(16, 185, 129, 0.4)',
        },
        accent: {
          DEFAULT: '#F59E0B', // Amber 500 (Gold)
          light: '#FBBF24',   // Amber 400
          dark: '#D97706',    // Amber 600
        },
        dark: {
          DEFAULT: '#030712', // Gray 950 (Rich Black)
          50: '#111827',      // Gray 900
          100: '#1F2937',     // Gray 800
          200: '#374151',     // Gray 700
          300: '#4B5563',     // Gray 600
          400: '#6B7280',     // Gray 500
          500: '#9CA3AF',     // Gray 400
          card: '#111827',    // Gray 900
          border: '#374151',  // Gray 700
        },
        light: {
          DEFAULT: '#FFFFFF',
          100: '#F9FAFB',     // Gray 50
          200: '#F3F4F6',     // Gray 100
          300: '#E5E7EB',     // Gray 200
          card: '#FFFFFF',
          border: '#E5E7EB',
        },
        // Keep gray colors for text, but refined
        gray: {
          primary: '#111827',   // Gray 900
          secondary: '#4B5563', // Gray 600
          border: '#E5E7EB',    // Gray 200
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-cinematic': 'linear-gradient(135deg, #030712 0%, #111827 25%, #1F2937 50%, #111827 75%, #030712 100%)',
         // New Premium Gradient: Indigo to Emerald
        'gradient-pink-purple': 'linear-gradient(135deg, #6366F1 0%, #10B981 100%)',
        'mesh-gradient': 'radial-gradient(at 40% 20%, rgba(99, 102, 241, 0.3) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(16, 185, 129, 0.3) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(245, 158, 11, 0.2) 0px, transparent 50%)',
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'card-dark': '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
        'glow-pink': '0 0 20px rgba(99, 102, 241, 0.5)', // Renamed logic to Indigo
        'glow-purple': '0 0 20px rgba(16, 185, 129, 0.5)', // Renamed logic to Emerald
        'neon': '0 0 5px #6366F1, 0 0 20px #6366F1',
        'neon-purple': '0 0 5px #10B981, 0 0 20px #10B981',
      },
      animation: {
        'shimmer': 'shimmer 2s infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
        'fade-out': 'fadeOut 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.4s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'spin-slow': 'spin 20s linear infinite',
        'blob': 'blob 7s infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(236, 72, 153, 0.5)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 40px rgba(139, 92, 246, 0.8)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
