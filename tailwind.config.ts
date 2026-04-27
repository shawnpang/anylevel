import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50:  "#f6f6f7",
          100: "#e8e8eb",
          200: "#c8c8d0",
          300: "#9a9aa8",
          400: "#6e6e7d",
          500: "#4a4a59",
          600: "#33333f",
          700: "#22222b",
          800: "#15151c",
          900: "#0a0a10",
          950: "#050509",
        },
        accent: {
          DEFAULT: "#a3ff5e",       // electric green for the agent vibe
          dim: "#7ad13b",
          glow: "#c4ff8e",
        },
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Inter", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "monospace"],
      },
      animation: {
        "subtle-pulse": "subtle-pulse 4s ease-in-out infinite",
        "blink": "blink 1.2s step-end infinite",
      },
      keyframes: {
        "subtle-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
        "blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
