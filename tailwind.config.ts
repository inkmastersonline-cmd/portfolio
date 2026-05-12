import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
      },
      colors: {
        bg: "#0a0a0a",
        surface: "#111111",
        border: "#1f1f1f",
        muted: "#3a3a3a",
        dim: "#555555",
        text: "#e8e6e1",
        accent: "#ff5e3a",
      },
      keyframes: {
        wordUp: {
          "0%": { transform: "translateY(110%)", opacity: "0" },
          "100%": { transform: "translateY(0%)", opacity: "1" },
        },
        wordDown: {
          "0%": { transform: "translateY(0%)", opacity: "1" },
          "100%": { transform: "translateY(-110%)", opacity: "0" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "word-up": "wordUp 0.38s cubic-bezier(0.76, 0, 0.24, 1) forwards",
        "word-down": "wordDown 0.38s cubic-bezier(0.76, 0, 0.24, 1) forwards",
        "fade-in": "fadeIn 0.6s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
