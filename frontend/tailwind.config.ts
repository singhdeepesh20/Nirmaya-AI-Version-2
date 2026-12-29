import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172b2a",
        muted: "#71817e",
        brand: "#167d70",
        "brand-soft": "#ddf2ec",
        canvas: "#f7f9f8",
        line: "#e7ecea",
      },
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"] },
      boxShadow: { soft: "0 12px 36px rgba(22, 50, 46, .06)" },
    },
  },
  plugins: [],
};

export default config;
