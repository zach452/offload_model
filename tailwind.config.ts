import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#0a0a0c",
        surface: "#131316",
        "surface-2": "#1b1b1f",
        "surface-3": "#232328",
        border: "#2a2a30",
        foreground: "#f2f1ed",
        muted: "#9a9aa3",
        "muted-2": "#68686f",
        accent: {
          DEFAULT: "#e0a339",
          dim: "#8a6a2e",
          bright: "#f2c368",
        },
        scale: "#16a34a",
        iterate: "#d97706",
        rebuild: "#ea580c",
        rethink: "#dc2626",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      boxShadow: {
        panel: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 60px -20px rgba(0,0,0,0.6)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
