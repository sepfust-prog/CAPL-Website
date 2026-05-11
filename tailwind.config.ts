import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./services/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#006B3F",
          "navy-dark": "#003D2B",
          gold: "#8FB339",
          "gold-soft": "#EEF6DC",
          ink: "#143328"
        },
        forest: {
          50: "#F3F8EF",
          100: "#E3EFD9",
          500: "#4F9A45",
          700: "#006B3F",
          900: "#003D2B"
        },
        earth: {
          100: "#F4EAD3",
          300: "#CBB26A",
          700: "#5D5133"
        },
        graphite: "#143328"
      },
      boxShadow: {
        premium: "0 24px 80px rgba(0, 107, 63, 0.16)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Manrope", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: [typography]
};

export default config;
