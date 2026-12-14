import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF6EE", linen: "#F1EADB", beige: "#E4D8C0",
        sage: { 100: "#E6EBE1", 300: "#B5C2AC", 500: "#8A9B80", 700: "#5E6E55" },
        olive: { DEFAULT: "#4F5A3B", dark: "#343C27" },
        gold: { DEFAULT: "#B39555", light: "#D6C08A" },
        ink: "#2A2A22",
      },
      fontFamily: { serif: ["var(--font-serif)", "Georgia", "serif"], sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
