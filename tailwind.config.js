/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        night: "#1a0a14",
        wine: "#3b0f1f",
        kumkum: "#c01834",
        haldi: "#f5b60a",
        gold: "#e9b949",
        ivory: "#fff1d6",
        peacock: "#0e6b6f",
        ink: "#2a0a14",
      },
      fontFamily: {
        display: ['"Yatra One"', '"Tiro Devanagari Marathi"', "serif"],
        serif: ['"Tiro Devanagari Marathi"', '"Noto Serif Devanagari"', "serif"],
        body: ["Mukta", '"Noto Sans Devanagari"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
