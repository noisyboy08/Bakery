/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-brown": "#2B1B18",
        "brand-brown-medium": "#3E2723",
        "brand-brown-light": "#6D4C41",
        "brand-cream": "#FFFCF5",
        "brand-yellow": "#F4C542",
        "card-peach": "#FFD8C2",
        "card-pink": "#FF9EAA",
        "card-blue": "#AEE2FF",
        "card-beige": "#F5E6D3",
        "card-orange": "#FFE0B2",
        "card-olive": "#C5D5A5",
        "card-rust": "#D4A08A",
        "card-sage": "#B8C9A3",
      },
      fontFamily: {
        fredoka: ["'Fredoka'", "sans-serif"],
        jakarta: ["'Plus Jakarta Sans'", "sans-serif"],
        dancing: ["'Dancing Script'", "cursive"],
      },
      borderRadius: {
        "4xl": "40px",
        "5xl": "50px",
      },
    },
  },
  plugins: [],
};
