import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        night: {
          DEFAULT: "#1a2332",
          soft: "#243044",
        },
        bordeaux: {
          DEFAULT: "#7f2d14",
          deep: "#5c1f0e",
          soft: "#a34828",
        },
        paper: {
          DEFAULT: "#f7f3ee",
          deep: "#ebe4da",
        },
        gold: "#b08d57",
        muted: "#57534e",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 50px -28px rgba(26, 35, 50, 0.45)",
      },
    },
  },
  plugins: [],
} satisfies Config;
