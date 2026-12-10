import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.ts"],
  theme: {
    extend: {
      colors: {
        ink: "#080808",
        coal: "#171717",
        coal2: "#1F1F1F",
        ember: "rgb(var(--accent-rgb) / <alpha-value>)",
        mute: "#A1A1AA",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: { mega: "0.2em" },
      maxWidth: { site: "84rem" },
    },
  },
  plugins: [],
};
export default config;
