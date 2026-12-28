import type { Config } from "tailwindcss";

// Theme derived directly from the Ashish Vidhyalay (Kesharpura, Est. 1983) crest:
// Slate Teal (#367576 / #265657) from the laurel branches & ribbon,
// Heritage Crimson (#B3221C / #8E1A15) from the central shield.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#265657",
          dark: "#1A3E3F",
          light: "#367576",
          tint: "#EDF5F5",
        },
        parchment: {
          DEFAULT: "#FAF8F5",
          warm: "#F2EFEA",
          border: "#E1DCD4",
        },
        ochre: {
          DEFAULT: "#B3221C",
          dark: "#8E1A15",
          tint: "#FBF1F0",
        },
        ink: {
          DEFAULT: "#232323",
          muted: "#4F5656",
          subtle: "#646D6D",
        },
      },
      fontFamily: {
        display: [
          "var(--font-dm-sans)",
          "var(--font-noto-gujarati)",
          "var(--font-noto-devanagari)",
          "system-ui",
          "sans-serif",
        ],
        sans: [
          "var(--font-dm-sans)",
          "var(--font-noto-gujarati)",
          "var(--font-noto-devanagari)",
          "system-ui",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
