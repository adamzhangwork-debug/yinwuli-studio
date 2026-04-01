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
        "bg-primary": "#FBF8F4",
        "bg-secondary": "#FFFFFF",
        "bg-alt": "#F5F0EB",
        "bg-footer": "#2D2A3E",
        "accent-purple": "#9B8EC4",
        "accent-purple-deep": "#7B6FA4",
        "accent-purple-light": "#E8E3F3",
        "accent-amber": "#E8A849",
        "accent-amber-light": "#FDF4E3",
        "accent-rose": "#D4A0A0",
        "accent-amber-deep": "#D4952E",
        "text-primary": "#2D2A3E",
        "text-body": "#4A4560",
        "text-secondary": "#7A7589",
        "text-muted": "#A8A3B5",
        "text-footer": "#D0CADF",
        "border-subtle": "#E0DBD5",
        "border-card": "#EDE8E3",
        "border-divide": "rgba(155, 142, 196, 0.15)",
      },
      fontFamily: {
        "serif-cn": ['"Noto Serif SC"', "serif"],
        "serif-en": ['"Playfair Display"', "serif"],
        "sans-cn": ['"Noto Sans SC"', "sans-serif"],
        "sans-en": ['"DM Sans"', "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      animation: {
        "fog-float": "fogFloat 20s ease-in-out infinite",
        "fog-float-reverse": "fogFloatReverse 25s ease-in-out infinite",
        "wave-breathe": "waveBreathe 4s ease-in-out infinite",
        "bounce-slow": "bounceSlow 2s ease-in-out infinite",
      },
      keyframes: {
        fogFloat: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)", opacity: "0.3" },
          "50%": { transform: "translate(100px, -50px) scale(1.2)", opacity: "0.5" },
        },
        fogFloatReverse: {
          "0%, 100%": { transform: "translate(0, 0) scale(1.1)", opacity: "0.25" },
          "50%": { transform: "translate(-80px, 30px) scale(0.9)", opacity: "0.45" },
        },
        waveBreathe: {
          "0%, 100%": { opacity: "0.3", transform: "scaleY(1)" },
          "50%": { opacity: "0.6", transform: "scaleY(1.1)" },
        },
        bounceSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
