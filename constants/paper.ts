// The paper stock in its daylight colours, for printed things, which keep
// them at night: magazine covers (components/blog/Cover.tsx) and share cards
// (lib/og.tsx). Live surfaces use the CSS variables of the same names in
// app/globals.css.
export const PAPER = {
  sky: "#a9c8da",
  butter: "#ffd36b",
  lilac: "#c9bcea",
  sage: "#b5d1a8",
  coral: "#f2977a",
} as const;

export type Paper = keyof typeof PAPER;
