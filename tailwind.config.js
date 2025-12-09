/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "c9-accent": "#00BFFF"
      },
      boxShadow: {
        glow: "0 10px 40px -15px rgba(0, 191, 255, 0.45)"
      }
    }
  },
  plugins: []
};

