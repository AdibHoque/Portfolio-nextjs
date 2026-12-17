import type {Config} from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Two surfaces: velvet for watching, blush paper for reading.
        velvet: "var(--velvet)",
        "velvet-raised": "var(--velvet-raised)",
        blush: "var(--blush)",
        petal: "var(--petal)",
        // Text and accents, named by the surface they sit on.
        ink: "var(--ink)",
        muted: "var(--muted)",
        "muted-dark": "var(--muted-dark)",
        rose: "var(--rose)",
        wine: "var(--wine)",
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
        "line-dark": "var(--line-dark)",
      },
      fontFamily: {
        // Archivo carries display and interface text; Literata carries reading.
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
        serif: ["var(--font-literata)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
