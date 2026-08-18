/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAF4E8",
        paperDark: "#F1E9D8",
        ink: "#37322B",
        "ink-soft": "#6E665A",
        leaf: "#4E7D5C",
        "leaf-dark": "#3B6349",
        sun: "#F0A63B",
        berry: "#DE5A4C",
        sky: "#8FC1D9",
      },
      fontFamily: {
        display: ["var(--font-display)", "Trebuchet MS", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "Segoe UI", "system-ui", "sans-serif"],
      },
      borderRadius: {
        blob: "2.4rem 2.6rem 2.2rem 2.8rem / 2.6rem 2.2rem 2.9rem 2.3rem",
        sticker: "255px 15px 225px 15px / 15px 225px 15px 255px",
      },
      boxShadow: {
        paper: "0 2px 0 rgba(55,50,43,0.08), 0 14px 34px -16px rgba(55,50,43,0.28)",
        sticker: "3px 3px 0 rgba(55,50,43,0.9)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-2deg)" },
          "50%": { transform: "rotate(2deg)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        wiggle: "wiggle 3.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
