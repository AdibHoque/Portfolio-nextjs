"use client";

import {useEffect, useRef, type MutableRefObject} from "react";
import {LAMP, LIT, shadow, type View} from "./scene";

// The lamp hangs on a cord and obeys gravity. It drops in and swings to rest
// when the page opens, leans toward the pointer, and can be pulled and let
// go. The light on the wall and every shadow follow it. All of it is
// transforms on layers that are already painted, and the loop sleeps as soon
// as the lamp hangs still or the hero is off screen.

const PIVOT = 560; // units above the lamp's resting point
const GRAVITY = 5200;
const DRAG = 1.45;
const SPRING = 210;
const DAMP = 11;
// As far as the lamp goes, pulled or thrown: its angle, and how much the cord
// gives. The light on the wall (.dusk in Hero.module.css) is sized to this.
const SWING: Record<View, number> = {wide: 0.95, tall: 0.5};
const STRETCH = 210;

// `root` is a selector for the section that holds the light and the shadows.
export function useLamp(section: MutableRefObject<HTMLElement | null>, root: string) {
  const tug = useRef<(amount: number) => void>(() => {});

  useEffect(() => {
    const el = document.querySelector<HTMLElement>(root);
    section.current = el;
    if (!el) return;
    const swings = Array.from(el.querySelectorAll<HTMLElement>("[data-swing]"));
    const tilts = Array.from(el.querySelectorAll<HTMLElement>("[data-tilt]"));
    const casts = Array.from(el.querySelectorAll<HTMLElement>("[data-cast]"));
    const ruler = el.querySelector<HTMLElement>("[data-ruler]")!;
    const grab = el.querySelector<HTMLElement>("[data-grab]")!;
    // Marks where the lamp hangs at rest; it never moves.
    const rest = el.querySelector<HTMLElement>("[data-rest]")!;
    const tall = matchMedia("(max-width: 819px), (max-aspect-ratio: 1/1)");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");

    let u = 1;
    let view: View = "wide";
    // Angle from straight down, and how far the cord is stretched.
    let a = 0;
    let va = 0;
    let s = 0;
    let vs = 0;
    let lean = 0;
    let held: {x: number; y: number} | null = null;
    let onScreen = true;
    let frame = 0;
    let last = 0;

    const draw = () => {
      const len = PIVOT + s;
      const dx = Math.sin(a) * len;
      const dy = Math.cos(a) * len - PIVOT;
      const t = `translate3d(${(dx * u).toFixed(2)}px, ${(dy * u).toFixed(2)}px, 0)`;
      for (const n of swings) n.style.transform = t;
      for (const n of tilts) n.style.transform = `rotate(${(-a).toFixed(4)}rad)`;
      const lamp = {x: LAMP[view].x + dx, y: LAMP[view].y + dy};
      casts.forEach((n, i) => {
        const [x, y] = shadow(LIT[i], view, lamp);
        n.style.transform = `translate3d(${(x * u).toFixed(2)}px, ${(y * u).toFixed(2)}px, 0)`;
      });
    };

    const step = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
      last = now;
      if (held) {
        const len = Math.hypot(held.x, held.y + PIVOT);
        const ta = Math.max(-SWING[view], Math.min(SWING[view], Math.atan2(held.x, held.y + PIVOT)));
        const ts = Math.max(-90, Math.min(STRETCH, len - PIVOT));
        const k = 1 - Math.exp(-dt * 16);
        const pa = a;
        const ps = s;
        a += (ta - a) * k;
        s += (ts - s) * k;
        va = (a - pa) / dt;
        vs = (s - ps) / dt;
      } else {
        // Two half steps keep the swing true at low frame rates.
        for (let i = 0; i < 2; i++) {
          const h = dt / 2;
          va += (-(GRAVITY / (PIVOT + s)) * Math.sin(a - lean) - DRAG * va) * h;
          a += va * h;
          vs += (-SPRING * s - DAMP * vs) * h;
          s += vs * h;
        }
        // Thrown hard, it stops at the end of its cord and falls back.
        if (Math.abs(a) > SWING[view]) {
          a = Math.sign(a) * SWING[view];
          va = 0;
        }
        if (s > STRETCH) {
          s = STRETCH;
          vs = 0;
        }
      }
      draw();
      const still =
        !held && Math.abs(va) < 0.0015 && Math.abs(a - lean) < 0.0008 && Math.abs(vs) < 0.6 && Math.abs(s) < 0.12;
      frame = still || !onScreen ? 0 : requestAnimationFrame(step);
    };

    const wake = () => {
      if (frame || !onScreen || calm.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };

    const measure = () => {
      u = ruler.offsetWidth / 100;
      view = tall.matches ? "tall" : "wide";
      draw();
    };

    tug.current = (amount) => {
      vs += amount;
      va += amount * 0.0006;
      wake();
    };

    // The pointer draws the lamp toward it, a few degrees at most.
    const onMove = (e: PointerEvent) => {
      if (held) {
        const box = rest.getBoundingClientRect();
        held = {x: (e.clientX - box.left) / u - grabAt.x, y: (e.clientY - box.top) / u - grabAt.y};
        wake();
      } else if (e.pointerType === "mouse") {
        lean = (e.clientX / window.innerWidth - LAMP.wide.x / 1440) * 0.2;
        wake();
      }
    };
    const onLeave = () => {
      lean = 0;
      wake();
    };

    let grabAt = {x: 0, y: 0};
    const onDown = (e: PointerEvent) => {
      if (calm.matches) return;
      const box = rest.getBoundingClientRect();
      const len = PIVOT + s;
      const at = {x: Math.sin(a) * len, y: Math.cos(a) * len - PIVOT};
      grabAt = {x: (e.clientX - box.left) / u - at.x, y: (e.clientY - box.top) / u - at.y};
      held = at;
      grab.setPointerCapture(e.pointerId);
      wake();
    };
    const onUp = () => {
      held = null;
      wake();
    };

    const seen = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      wake();
    });

    measure();
    if (!calm.matches && window.scrollY < 80) {
      // Drop in from above, off to one side.
      a = 0.42;
      s = -460;
      va = -0.6;
      draw();
      el.dataset.ready = "";
      wake();
    } else {
      el.dataset.ready = "";
    }

    seen.observe(el);
    window.addEventListener("resize", measure);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    grab.addEventListener("pointerdown", onDown);
    grab.addEventListener("pointerup", onUp);
    grab.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      window.removeEventListener("resize", measure);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      grab.removeEventListener("pointerdown", onDown);
      grab.removeEventListener("pointerup", onUp);
      grab.removeEventListener("pointercancel", onUp);
    };
  }, [root, section]);

  return tug;
}
