/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#A8E6CF",
        secondary: "#3B8B6E",
        accent: "#D4AF37",
        neutral: {
          bg: "#F9FAFB",
          text: "#1F2937",
          subtext: "#4B5563",
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', "serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
