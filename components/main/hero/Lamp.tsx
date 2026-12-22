"use client";

import {useRef} from "react";
import {useLight} from "@/lib/useLight";
import {switchLight} from "@/lib/light";
import css from "./Hero.module.css";
import {LAMP, lampVars} from "./scene";
import {useLamp} from "./useLamp";

// The paper lantern: thirteen ribs across a 200-unit globe.
const ribs = Array.from({length: 13}, (_, i) => {
  const y = ((i - 6) / 7) * 100;
  const half = Math.sqrt(Math.max(0, 100 ** 2 - y ** 2));
  return `M${(-half).toFixed(1)} ${y.toFixed(1)}Q0 ${(y + half * 0.13).toFixed(1)} ${half.toFixed(1)} ${y.toFixed(1)}`;
}).join("");

// The lamp itself, its cord, and the pull that switches day and night. The
// section around it holds the light and the shadows this moves.
export default function Lamp({root}: {root: string}) {
  const section = useRef<HTMLElement | null>(null);
  const tug = useLamp(section, root);
  const light = useLight();
  const next = light === "night" ? "day" : "night";

  return (
    <div data-rest className={`${css.lampAt} ${css.lampBody}`} style={lampVars()}>
      <div data-swing className={css.swing}>
        <div data-tilt className={css.swing}>
          <span className={css.cord} />
          <svg viewBox="-170 -170 340 340" className={css.lantern} aria-hidden>
            <defs>
              <radialGradient id="lantern" cx="0.5" cy="0.57" r="0.57">
                <stop offset="0" stopColor="#fffef2" />
                <stop offset="0.42" stopColor="#fff1c0" />
                <stop offset="0.8" stopColor="#ffd673" />
                <stop offset="1" stopColor="#f2b53c" />
              </radialGradient>
              <radialGradient id="halo">
                <stop offset="0.5" stopColor="#ffdc8c" stopOpacity="0.8" />
                <stop offset="0.72" stopColor="#ffe3a4" stopOpacity="0.28" />
                <stop offset="1" stopColor="#ffe9b8" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle r="168" fill="url(#halo)" />
            <circle r="100" fill="url(#lantern)" />
            <path d={ribs} fill="none" stroke="#a96a12" strokeOpacity="0.3" strokeWidth="1.2" />
            <path d="M-17 -105h34v8h-34zM-15 97h30v7h-30z" fill="var(--cord)" />
          </svg>
          <span data-grab className={css.grab} />
          <button
            type="button"
            className={css.pull}
            onClick={(e) => {
              tug.current(700);
              const b = e.currentTarget.getBoundingClientRect();
              switchLight({x: b.left + b.width / 2, y: b.top - LAMP.wide.r / 2});
            }}
          >
            <span className={css.pullTag}>
              <span className="sr-only">Switch to </span>
              <span className="capitalize">{next}</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
