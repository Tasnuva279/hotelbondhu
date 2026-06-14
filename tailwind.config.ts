import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#102A2A",
        teal: "#0F766E",
        "teal-hover": "#115E59",
        tgreen: "#15803D",
        gold: "#F5A623",
        "gold-hover": "#D98C00",
        sand: "#F1EAD9",
        bg: "#F8F5EF",
        card: "#FFFFFF",
        border: "#E2E8F0",
        ink: "#102A2A",
        muted: "#64748B",
        ok: "#16A34A",
        warn: "#F59E0B",
        danger: "#DC2626",
        info: "#2563EB",
        accent: "#DC2626",
        // segment identities
        tvl: "#0E8F8F",
        tvl2: "#2563EB",
        tvlbg: "#EAFBFB",
        own: "#166534",
        "own-hover": "#125227",
        own2: "#F5A623",
        ownbg: "#F3FAF4",
        soft: "#EAF7F5",
        "soft-hover": "#D7F0EC",
      },
      fontFamily: {
        sans: ["Inter", "Manrope", "system-ui", "sans-serif"],
        serif: ["Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(15,42,61,0.08), 0 1px 2px rgba(15,42,61,0.04)",
        lift: "0 8px 24px rgba(15,42,61,0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
