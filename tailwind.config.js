/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "gov-green": "#0d6e52",
        "gov-emerald": "#1D9E75",
      },
    },
  },
  plugins: [],
};
