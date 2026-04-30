/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "#6366f1", // Indigo 500
        dark: "#0f172a", // Slate 900
        darker: "#020617", // Slate 950
        panel: "#1e293b", // Slate 800
        border: "#334155", // Slate 700
      }
    },
  },
  plugins: [],
}
