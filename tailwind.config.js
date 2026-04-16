/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
        heading: ["Raleway", "system-ui", "sans-serif"],
      },
      colors: {
        accent: {
          DEFAULT: "#0d6efd",
          dark: "#0a58ca",
        },
      },
    },
  },
  plugins: [],
};
