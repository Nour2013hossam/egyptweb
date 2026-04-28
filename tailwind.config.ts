import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#050A1A",
        royal: "#0F1F4A",
        gold: "#D4AF37",
      },
      boxShadow: {
        glow: "0 0 70px rgba(212,175,55,0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
