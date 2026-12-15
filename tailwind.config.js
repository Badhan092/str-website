/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#030e3d",
          primary: "#0023c9",
          accent: "#1658ff",
          tint: "#f6f9ff",
        },
      },
      backgroundImage: {
        "str-gradient": "linear-gradient(90deg, #0023c9 0%, #1658ff 85%)",
        "str-badge": "linear-gradient(135deg, #0023c9 0%, #1658ff 100%)",
      },
    },
  },
  plugins: [],
};