// The site mark: a heavy, wide A and H joined by one crossbar that runs
// through both letters, in void on an aurora foil tile. Drawn on a 64-unit
// grid; the tile's corners are 14 units round.
//
// The same drawing is used by the header (below), the social cards
// (lib/og.tsx) and the static icon files: app/icon.svg, app/favicon.ico,
// app/apple-icon.png and public/icons/*.png. If the mark changes, redraw
// those files from LOGO_PATH too.

export const LOGO_PATH =
  "M7 42.5 L17.5 21.5 L22.5 21.5 L33 42.5 L24.75 42.5 L20 24.5 L15.25 42.5 Z" + // A
  " M35.5 21.5 H43 V42.5 H35.5 Z" + // H, left stem
  " M49.5 21.5 H57 V42.5 H49.5 Z" + // H, right stem
  " M17 31.75 H53.25 V37.25 H15.5 Z"; // the bridge: the A's bar and the H's, in one

// The tile's light, corner to corner: iris, sky, cyan, mint, lime.
export const LOGO_FOIL =
  "linear-gradient(135deg, #8b93ff 0%, #5aa9ff 30%, #4fe0f0 55%, #5ef2bf 80%, #d8f66a 100%)";

// The mark at any size. The tile is plain CSS, so the foil can slide when
// the parent `group` is hovered.
export default function Logo({size = 40, className = ""}: {size?: number; className?: string}) {
  return (
    <span
      aria-hidden
      className={`block shrink-0 bg-[length:180%_180%] bg-[position:0%_0%] transition-[background-position] duration-700 ease-out group-hover:bg-[position:100%_100%] ${className}`}
      style={{width: size, height: size, borderRadius: size * (14 / 64), backgroundImage: LOGO_FOIL}}
    >
      <svg viewBox="0 0 64 64" width={size} height={size}>
        <path d={LOGO_PATH} fill="#05070e" />
      </svg>
    </span>
  );
}
