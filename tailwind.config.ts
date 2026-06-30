import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F4E9CF",
        terracotta: "#C1502E",
        campari: "#8C1F28",
        cobalt: "#1B4965",
        mustard: "#E0A458",
        ink: "#2B2420",
      },
      fontFamily: {
        poster: ["var(--font-poster)", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
        body: ["var(--font-body)", "serif"],
        type: ["var(--font-type)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
