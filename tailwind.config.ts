import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#071028",
        royal: "#0e1f45",
        gold: "#d4af37",
        pearl: "#f8f6f2",
      },
      boxShadow: {
        luxury: "0 24px 80px rgba(0,0,0,0.45)",
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.12) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};

export default config;
