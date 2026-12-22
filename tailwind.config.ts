import type {Config} from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Set by the room an element is in (app/globals.css).
        bg: "var(--bg)",
        "bg-2": "var(--bg-2)",
        ink: "var(--ink)",
        soft: "var(--soft)",
        rule: "var(--rule)",
        lamp: "var(--lamp)",
        "lamp-ink": "var(--lamp-ink)",
        // The paper stock.
        sky: "var(--sky)",
        butter: "var(--butter)",
        lilac: "var(--lilac)",
        sage: "var(--sage)",
        coral: "var(--coral)",
        bottle: "var(--bottle)",
      },
      transitionTimingFunction: {
        settle: "var(--settle)",
      },
    },
  },
  plugins: [
    // Windows with the links in the header. In an upright one the hero's lamp
    // hangs where those links would be, so they go along the bottom instead.
    // app/globals.css has the same query.
    plugin(({addVariant}) => {
      addVariant("bar", "@media (min-width: 1240px), (min-width: 820px) and (min-aspect-ratio: 1001/1000)");
    }),
  ],
};
export default config;
