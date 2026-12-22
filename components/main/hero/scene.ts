// Where everything in the hero stands, in design units (one unit is one
// pixel on a 1440-wide desktop, or on a 390-wide phone; CSS scales it with
// --u). There are two arrangements: `wide` and `tall`.
//
// Every lit thing casts a shadow away from the lamp: its offset is the
// distance from the lamp to the thing's centre, times `depth` (how far the
// thing stands off the wall). The server renders the shadows for the lamp at
// rest; useLamp.ts moves them while it swings.

export type View = "wide" | "tall";
type Box = {x: number; y: number; w: number; h: number; tilt: number};
type Word = {x: number; y: number; size: number};

export const LAMP: Record<View, {x: number; y: number; r: number}> = {
  wide: {x: 1068, y: 196, r: 84},
  tall: {x: 146, y: 78, r: 36},
};

// Letter centres and widths in ems, measured from the cut face at weight 840.
export const WORDS = {
  adib: {
    letters: [["A", 0.366], ["d", 1.022], ["i", 1.454], ["b", 1.889]] as const,
    depth: 0.05,
    wide: {x: 44, y: 98, size: 338} as Word,
    tall: {x: 14, y: 106, size: 166} as Word,
  },
  hoque: {
    letters: [["H", 0.374], ["o", 1.041], ["q", 1.625], ["u", 2.205], ["e", 2.751]] as const,
    depth: 0.095,
    wide: {x: 402, y: 374, size: 338} as Word,
    tall: {x: 14, y: 360, size: 121} as Word,
  },
};

export const PRINTS = {
  app: {
    depth: 0.065,
    wide: {x: 838, y: 304, w: 520, h: 296, tilt: 0} as Box,
    tall: {x: 74, y: 262, w: 268, h: 153, tilt: 0} as Box,
  },
  film: {
    depth: 0.09,
    wide: {x: 752, y: 146, w: 180, h: 320, tilt: -2.5} as Box,
    tall: {x: 26, y: 236, w: 98, h: 174, tilt: -2.5} as Box,
  },
  pin: {
    depth: 0.09,
    wide: {x: 1212, y: 156, w: 164, h: 246, tilt: 3} as Box,
    tall: {x: 276, y: 230, w: 94, h: 141, tilt: 3} as Box,
  },
};

export type PrintId = keyof typeof PRINTS;

export type Lit = {depth: number; wide: [number, number]; tall: [number, number]};

// The centre of each lit thing, in the order the shadows appear in the DOM:
// the letters of Adib, the letters of Hoque, then the prints.
export const LIT: Lit[] = [
  ...(["adib", "hoque"] as const).flatMap((id) => {
    const w = WORDS[id];
    return w.letters.map(([, cx]): Lit => ({
      depth: w.depth,
      wide: [w.wide.x + cx * w.wide.size, w.wide.y + 0.55 * w.wide.size],
      tall: [w.tall.x + cx * w.tall.size, w.tall.y + 0.55 * w.tall.size],
    }));
  }),
  ...(Object.keys(PRINTS) as PrintId[]).map((id): Lit => {
    const p = PRINTS[id];
    return {
      depth: p.depth,
      wide: [p.wide.x + p.wide.w / 2, p.wide.y + p.wide.h / 2],
      tall: [p.tall.x + p.tall.w / 2, p.tall.y + p.tall.h / 2],
    };
  }),
];

// A little straight down as well, so nothing right under the lamp floats.
export const DROP = 4;

export function shadow(lit: Lit, view: View, lamp: {x: number; y: number}): [number, number] {
  const [cx, cy] = lit[view];
  // On the tall wall everything hangs below the lamp; stand it closer in.
  const depth = view === "tall" ? lit.depth * 0.62 : lit.depth;
  return [(cx - lamp.x) * depth, (cy - lamp.y) * depth + DROP];
}

const n = (v: number) => Number(v.toFixed(2));

// The resting shadow as CSS custom properties.
export function restingShadow(lit: Lit): React.CSSProperties {
  const [wx, wy] = shadow(lit, "wide", LAMP.wide);
  const [tx, ty] = shadow(lit, "tall", LAMP.tall);
  return {"--wsx": n(wx), "--wsy": n(wy), "--tsx": n(tx), "--tsy": n(ty)} as React.CSSProperties;
}

export function boxVars(b: {wide: Box; tall: Box}): React.CSSProperties {
  const {wide: w, tall: t} = b;
  return {
    "--wx": w.x, "--wy": w.y, "--ww": w.w, "--wh": w.h, "--wt": `${w.tilt}deg`,
    "--tx": t.x, "--ty": t.y, "--tw": t.w, "--th": t.h, "--tt": `${t.tilt}deg`,
  } as React.CSSProperties;
}

export function wordVars(b: {wide: Word; tall: Word}): React.CSSProperties {
  return {
    "--wx": b.wide.x, "--wy": b.wide.y, "--ws": b.wide.size,
    "--tx": b.tall.x, "--ty": b.tall.y, "--ts": b.tall.size,
  } as React.CSSProperties;
}

export function lampVars(): React.CSSProperties {
  const {wide: w, tall: t} = LAMP;
  return {
    "--wx": w.x, "--wy": w.y, "--wr": w.r,
    "--tx": t.x, "--ty": t.y, "--tr": t.r,
  } as React.CSSProperties;
}
