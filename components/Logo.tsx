// The site mark: a heavy, wide A and H joined by one crossbar that runs
// through both letters, in bottle green on the yellow disc of the lamp.
// Drawn on a 64-unit grid.
//
// The same drawing is used by the header (below), the share cards
// (lib/og.tsx) and the static icon files: app/icon.svg, app/favicon.ico,
// app/apple-icon.png and public/icons/*.png. If the mark changes, redraw
// those files from LOGO_PATH too.

export const LOGO_PATH =
  "M7 42.5 L17.5 21.5 L22.5 21.5 L33 42.5 L24.75 42.5 L20 24.5 L15.25 42.5 Z" + // A
  " M35.5 21.5 H43 V42.5 H35.5 Z" + // H, left stem
  " M49.5 21.5 H57 V42.5 H49.5 Z" + // H, right stem
  " M17 31.75 H53.25 V37.25 H15.5 Z"; // the bridge: the A's bar and the H's, in one

export const LOGO_DISC = "#ffc94f";
export const LOGO_INK = "#12302a";

export default function Logo({size = 40, className = ""}: {size?: number; className?: string}) {
  return (
    <svg aria-hidden viewBox="0 0 64 64" width={size} height={size} className={`block shrink-0 ${className}`}>
      <circle cx="32" cy="32" r="32" style={{fill: `var(--disc, ${LOGO_DISC})`}} />
      <path d={LOGO_PATH} fill={LOGO_INK} />
    </svg>
  );
}
