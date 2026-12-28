import type { Config } from "tailwindcss";

// Theme derived directly from the Ashish Vidhyalay (Kesharpura, Est. 1983) crest.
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
        canvas: {
          DEFAULT: "#F6F4F0",
          card: "#FFFFFF",
          border: "#E1DCD4",
          subtle: "#ECE8E1",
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
        display: ["var(--font-newsreader)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
