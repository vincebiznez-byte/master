import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#ecfeff",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490"
        },
        panel: "#0b1120"
      },
      boxShadow: {
        soft: "0 8px 30px rgba(15, 23, 42, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
