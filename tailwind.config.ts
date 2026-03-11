import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./client/index.html",
    "./client/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        bold: ["Poppins", "sans-serif"],
      },
      colors: {
        teal: {
          50: "oklch(0.95 0.01 200)",
          100: "oklch(0.90 0.02 200)",
          200: "oklch(0.80 0.05 200)",
          300: "oklch(0.70 0.10 200)",
          400: "oklch(0.60 0.15 200)",
          500: "oklch(0.55 0.15 200)",
          600: "oklch(0.50 0.18 195)",
          700: "oklch(0.45 0.15 190)",
          800: "oklch(0.35 0.12 185)",
          900: "oklch(0.25 0.08 180)",
        },
        orange: {
          50: "oklch(0.95 0.01 30)",
          100: "oklch(0.90 0.05 30)",
          200: "oklch(0.80 0.10 30)",
          300: "oklch(0.70 0.15 30)",
          400: "oklch(0.60 0.18 30)",
          500: "oklch(0.55 0.18 30)",
          600: "oklch(0.50 0.20 25)",
          700: "oklch(0.45 0.18 20)",
          800: "oklch(0.35 0.15 15)",
          900: "oklch(0.25 0.10 10)",
        },
      },
      backgroundImage: {
        "gradient-dramatic": "linear-gradient(135deg, oklch(0.12 0.02 200) 0%, oklch(0.15 0.03 30) 100%)",
        "gradient-teal-orange": "linear-gradient(to right, oklch(0.55 0.15 200), oklch(0.55 0.18 30))",
      },
      boxShadow: {
        "glow-teal": "0 0 20px oklch(0.70 0.20 195 / 0.3)",
        "glow-orange": "0 0 20px oklch(0.55 0.18 30 / 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
