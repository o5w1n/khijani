import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          DEFAULT: "#1a6b3c",
          deep: "#11482a",
        },
        gold: {
          DEFAULT: "#f5a623",
          ink: "var(--gold-ink)",
        },
        terra: {
          DEFAULT: "#c0623a",
          ink: "var(--terra-ink)",
        },
        ink: {
          DEFAULT: "#181c18",
          soft: "#43493f",
          faint: "#656b60",
        },
        paper: {
          DEFAULT: "#f7f3ea",
          deep: "#efe9db",
        },
        rule: {
          DEFAULT: "rgba(24, 28, 24, 0.16)",
          control: "var(--rule-control)",
        },
      },
      fontFamily: {
        display: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        body: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
