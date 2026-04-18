/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        xl: "12px",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        cityLight: {
          "primary": "#2563EB",
          "secondary": "#3B82F6",
          "accent": "#60A5FA",
          "neutral": "#F8FAFC",
          "base-100": "#FFFFFF",
          "base-200": "#F1F5F9",
          "info": "#3ABFF8",
          "success": "#36D399",
          "warning": "#FBBD23",
          "error": "#F87272",
        },
      },
      {
        cityDark: {
          "primary": "#2563EB",
          "secondary": "#1E293B",
          "accent": "#38BDF8",
          "neutral": "#1E293B",
          "base-100": "#0F172A",
          "base-200": "#020617",
          "info": "#0CA5E9",
          "success": "#22C55E",
          "warning": "#F59E0B",
          "error": "#EF4444",
        },
      },
    ],
  },
};