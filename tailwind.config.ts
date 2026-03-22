import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.mdx",
  ],
  theme: {
    extend: {
      colors: {
        abhh: {
          burgundy: "#811519",
          accent: "#c41e24",
          cream: "#f5f0eb",
          dark: "#0c0f1a",
        },
        chapter: {
          diagnosis: { light: "#fde8e8", dark: "rgba(196,30,36,0.2)", text: "#811519", "text-dark": "#e85555" },
          prognosis: { light: "#e8f0fd", dark: "rgba(25,86,168,0.2)", text: "#1956a8", "text-dark": "#5588cc" },
          treatment: { light: "#e8fdf0", dark: "rgba(25,168,85,0.2)", text: "#19a855", "text-dark": "#55cc88" },
          doses: { light: "#fff3e0", dark: "rgba(230,126,34,0.2)", text: "#e67e22", "text-dark": "#e6a855" },
          bgcll: { light: "#f3e8fd", dark: "rgba(124,58,237,0.2)", text: "#7c3aed", "text-dark": "#9966ee" },
        },
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "14px",
      },
    },
  },
  plugins: [],
};

export default config;
