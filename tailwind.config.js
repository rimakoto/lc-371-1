/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        cream: '#FFF8E7',
        'cream-dark': '#F5EAD0',
        coral: '#FF8C69',
        'coral-light': '#FFB8A0',
        'coral-dark': '#E67350',
        mint: '#98D8C8',
        'mint-light': '#C0E8DD',
        peach: '#FFD3B6',
        'peach-light': '#FFE5D0',
        lavender: '#C7B8EA',
      },
      fontFamily: {
        cute: ['"ZCOOL KuaiLe"', '"Nunito"', 'system-ui', 'sans-serif'],
        body: ['"Nunito"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-ring': 'pulse-ring 1.2s ease-in-out infinite',
        'pop-in': 'pop-in 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'pop-out': 'pop-out 0.25s ease-in forwards',
        'shake': 'shake 0.4s ease-in-out',
        'modal-pop': 'modal-pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'emoji-fall': 'emoji-fall 3s ease-in forwards',
        'float-slow': 'float-slow 4s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        'pulse-ring': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255, 140, 105, 0.6), 0 0 0 4px rgba(255, 140, 105, 0.3)' },
          '50%': { boxShadow: '0 0 0 8px rgba(255, 140, 105, 0), 0 0 0 12px rgba(255, 140, 105, 0)' },
        },
        'pop-in': {
          '0%': { transform: 'scale(0.6)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'pop-out': {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.25)', opacity: '0.6' },
          '100%': { transform: 'scale(0.3)', opacity: '0' },
        },
        'shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-6px)' },
          '75%': { transform: 'translateX(6px)' },
        },
        'modal-pop': {
          '0%': { transform: 'scale(0.8) translateY(20px)', opacity: '0' },
          '100%': { transform: 'scale(1) translateY(0)', opacity: '1' },
        },
        'emoji-fall': {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(360deg)', opacity: '0.7' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'glow': {
          '0%, 100%': { filter: 'drop-shadow(0 0 6px rgba(255, 140, 105, 0.5))' },
          '50%': { filter: 'drop-shadow(0 0 16px rgba(255, 140, 105, 0.9))' },
        },
      },
      boxShadow: {
        'cute': '0 8px 30px rgba(255, 140, 105, 0.18), 0 2px 8px rgba(0,0,0,0.06)',
        'cute-hover': '0 12px 40px rgba(255, 140, 105, 0.28), 0 4px 12px rgba(0,0,0,0.08)',
        'tile': '0 4px 12px rgba(0,0,0,0.08), inset 0 -3px 0 rgba(0,0,0,0.05)',
        'tile-selected': '0 6px 20px rgba(255, 140, 105, 0.45), inset 0 -3px 0 rgba(255,140,105,0.2)',
      },
    },
  },
  plugins: [],
};
