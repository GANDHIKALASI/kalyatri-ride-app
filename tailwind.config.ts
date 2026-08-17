import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#FF5E1A",
          pink: "#E60067",
          purple: "#7000FF",
          cyan: "#00E5FF",
          dark: "#0A0D18",
          card: "#121629",
          cardHover: "#1A2038",
          border: "#2A3254",
        },
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #FF5E1A 0%, #E60067 50%, #7000FF 100%)",
        "gradient-brand-glow": "linear-gradient(135deg, rgba(255,94,26,0.3) 0%, rgba(230,0,103,0.3) 50%, rgba(112,0,255,0.3) 100%)",
        "glass-gradient": "linear-gradient(135deg, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.02) 100%)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-outfit)", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 15px rgba(255, 94, 26, 0.4)" },
          "100%": { boxShadow: "0 0 30px rgba(112, 0, 255, 0.8)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
