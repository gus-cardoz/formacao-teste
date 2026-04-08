/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "brand-dark": "#081E3B",
        "brand-gold": "#C8A35A",
        "brand-gold-light": "#D4B76A",
      },
      fontFamily: {
        sans: ['"Gotham"', "sans-serif"],
        serif: ['"Quincy CF"', "serif"],
      },
    },
  },
  plugins: [],
};
