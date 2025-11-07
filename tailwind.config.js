/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#0d0d0d",
          card: "#121212",
          accent: "#38bdf8",
          subtle: "#1a1a1a"
        }
      },
      boxShadow: {
        soft: "0 10px 25px rgba(0,0,0,0.25)"
      },
      borderRadius: {
        '2xl': '1rem'
      }
    },
  },
  darkMode: "class",
  plugins: [],
};
