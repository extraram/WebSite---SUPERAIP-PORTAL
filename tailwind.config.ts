import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bgPrimary: "#050d1f",
        bgSecondary: "#081428",
        blue: "#0057FF",
        cyan: "#00C2FF",
        gold: "#F5A623",
        violet: "#7C3AED",
        textPrimary: "#F0F4FF",
        textSecondary: "#7A90B4"
      },
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"]
      }
    }
  },
  plugins: []
};

export default config;
