import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          red: "#d32f2f",
          yellow: "#fbc02d",
        },
        dark: {
          black: "#1a1a1a",
        },
        gray: {
          light: "#f4f4f4",
        }
      },
    },
  },
  plugins: [],
};
export default config;
