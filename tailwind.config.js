/** @type {import('tailwindcss').Config} */
export default {
  // Enable class-based dark mode (we toggle .dark on <html>)
  darkMode: "class",

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#E8A020",
          light:   "#F5C15E",
          dark:    "#C4820F",
        },
      },
      fontFamily: {
        display: ["'Barlow Condensed'", "sans-serif"],
        body:    ["'Sora'",             "sans-serif"],
      },
      animation: {
        "float":      "floatIcon 3s ease-in-out infinite",
        "glow-pulse": "floatGlow 8s ease-in-out infinite",
        "scroll-line":"scrollLine 2s ease-in-out infinite",
        "spin":       "spin 1s linear infinite",
      },
    },
  },

  plugins: [],
};
