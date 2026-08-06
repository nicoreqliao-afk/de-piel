import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Grafito (casi negro) para texto y secciones oscuras
        graphite: {
          DEFAULT: "#131517",
          950: "#0B0C0E",
          900: "#131517",
          800: "#1D2024",
          700: "#2B2F35",
          600: "#3D434A",
          500: "#5C636C",
        },
        // Dorado premium · color de marca / acento
        gold: {
          50: "#FBF7EC",
          100: "#F5EBCF",
          200: "#EAD7A0",
          300: "#DCBE6E",
          400: "#CDA24A",
          500: "#B7882F",
          600: "#956B23",
          700: "#75541F",
          800: "#5E441F",
          900: "#4E391E",
        },
        // Neutros cálidos (arena) para fondos y bordes
        sand: {
          50: "#FAF7F1",
          100: "#F3EEE3",
          200: "#E8E0D0",
          300: "#D8CCB4",
        },
        // Greige suave (pastel) para secciones elegantes
        pearl: {
          50: "#F4F3F0",
          100: "#EDEBE5",
          200: "#E2DFD7",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,18,12,.04), 0 14px 36px -18px rgba(20,18,12,.20)",
        cta: "0 12px 30px -10px rgba(205,162,74,.45)",
        soft: "0 1px 0 rgba(20,18,12,.04), 0 1px 3px rgba(20,18,12,.06)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      maxWidth: {
        "7xl": "80rem",
      },
    },
  },
  plugins: [],
};

export default config;
