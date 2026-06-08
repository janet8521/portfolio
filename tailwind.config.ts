import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: "#800020",
          dark: "#5e0b15",
          deep: "#3d0810",
        },
        gold: {
          DEFAULT: "#d4af37",
          light: "#e6c75a",
        },
        cream: "#fdf8f3",
        ink: "#2b2b2b",
        muted: "#6e6e6e",
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "sans-serif"],
        display: ["var(--font-montserrat)", "sans-serif"],
      },
      maxWidth: {
        content: "1140px",
      },
      borderRadius: {
        card: "16px",
      },
      boxShadow: {
        card: "0 10px 30px rgba(61, 8, 16, 0.12)",
        "card-lg": "0 20px 45px rgba(61, 8, 16, 0.18)",
      },
      keyframes: {
        bounce: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(10px)" },
        },
      },
      animation: {
        "scroll-bounce": "bounce 1.8s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
