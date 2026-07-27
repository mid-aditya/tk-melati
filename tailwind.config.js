/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#002B5B",
        "navy-dark": "#001A3A",
        red: "#E8333C",
        gold: "#C5A47E",
        "gray-light": "#F4F4F4",
        "gray-mid": "#CCCCCC",
        "text-muted": "#666666",
      },
    },
  },
  plugins: [],
};
