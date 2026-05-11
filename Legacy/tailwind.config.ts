import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "fei-blue": "#0057FF",
        "fei-deep": "#02102A",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(0, 87, 255, 0.35)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at 50% 50%, rgba(0,87,255,0.14), transparent 50%), linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
      },
      backgroundSize: {
        "hero-grid": "100% 100%, 32px 32px, 32px 32px",
      },
    },
  },
  plugins: [],
};

export default config;
