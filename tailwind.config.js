/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html",
    "./assest/**/*.{html,js}"],
  theme: {
    extend: {
      keyframes: {
    scaleIn: {
      "0%": { opacity: "0", transform: "scale(0.8)" },
      "100%": { opacity: "1", transform: "scale(1)" },
    },
  },
  animation: {
    scaleIn: "scaleIn 0.6s ease-out forwards",
  },
    },
  },
  plugins: [],
}


