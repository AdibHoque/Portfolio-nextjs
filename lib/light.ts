// Day and night. The choice lives on <html data-light="…">, is set before
// first paint by the boot script in app/layout.tsx, and is remembered in
// local storage. Everything else (colours, the hero's darkness) is CSS.

export type Light = "day" | "night";
export const LIGHT_KEY = "light";
// Sent on `window` after a change, so every switch on the page agrees.
export const LIGHT_EVENT = "lightchange";

export function currentLight(): Light {
  return document.documentElement.dataset.light === "night" ? "night" : "day";
}

// The phone browser's own bar takes the colour of the wall.
export function tintBrowser(light: Light) {
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", light === "night" ? "#16374a" : "#a9c8da");
}

function apply(next: Light) {
  document.documentElement.dataset.light = next;
  try {
    localStorage.setItem(LIGHT_KEY, next);
  } catch {
    // Private windows can refuse storage; the switch still works.
  }
  window.dispatchEvent(new Event(LIGHT_EVENT));
}

type WithViewTransition = Document & {
  startViewTransition?: (update: () => void) => unknown;
};

// Flips the light. The new room spreads out from `from` (the lamp, or the
// button that was pressed) where the browser can do that.
export function switchLight(from: {x: number; y: number}) {
  const next: Light = currentLight() === "night" ? "day" : "night";
  const root = document.documentElement;
  root.style.setProperty("--from-x", `${from.x}px`);
  root.style.setProperty("--from-y", `${from.y}px`);

  const doc = document as WithViewTransition;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (doc.startViewTransition && !calm) doc.startViewTransition(() => apply(next));
  else apply(next);
}
