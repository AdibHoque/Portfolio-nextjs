import type {Config} from "tailwindcss";
import plugin from "tailwindcss/plugin";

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
        // Midnight surfaces, from deepest to most raised.
        void: "var(--void)",
        night: "var(--night)",
        "night-2": "var(--night-2)",
        // Text, from strongest to quietest. All pass AA on every surface.
        text: "var(--text)",
        dim: "var(--dim)",
        faint: "var(--faint)",
        // The holographic foil, as single stops.
        pink: "var(--pink)",
        lilac: "var(--lilac)",
        cyan: "var(--cyan)",
        mint: "var(--mint)",
        gold: "var(--gold)",
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
      },
      fontFamily: {
        // Anybody carries display and interface type; its width axis is
        // animated. Fraunces carries reading text and italic flourishes.
        sans: ["var(--font-anybody)", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
      },
    },
  },
  plugins: [
    // `moving:` applies only while the page runs its motion (the `motion`
    // class set by the boot script in app/layout.tsx). Scroll-driven layouts
    // such as the sideways gallery use it, so they fall back to a plain
    // column for reduced motion or when scripts don't run.
    plugin(({addVariant}) => addVariant("moving", ".motion &")),
  ],
};
export default config;
