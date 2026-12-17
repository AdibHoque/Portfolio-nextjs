"use client";

import {useEffect, useRef} from "react";
import gsap from "gsap";
import {SITE} from "@/constants/site";

// The intro curtain: the name rises, a counter runs to 100, and the curtain
// lifts off the hero. It plays only when the boot script in layout.tsx has
// set `html.intro` (first homepage visit of the session, motion allowed).
// A click skips it. When it ends it fires `intro:done` for the hero.
export default function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (!el || !html.classList.contains("intro")) return;

    const count = el.querySelector<HTMLElement>("[data-count]")!;
    const letters = el.querySelectorAll("[data-letter]");
    const bar = el.querySelector("[data-bar]");
    const n = {v: 0};

    const finish = () => {
      html.classList.remove("intro");
      try {
        sessionStorage.setItem("intro-seen", "1");
      } catch {}
      window.dispatchEvent(new Event("intro:done"));
    };

    const tl = gsap.timeline({onComplete: finish});
    tl.fromTo(
      letters,
      {yPercent: 115},
      {yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.045},
      0.1
    )
      .to(
        n,
        {
          v: 100,
          duration: 1.4,
          ease: "power2.inOut",
          onUpdate: () => {
            count.textContent = String(Math.round(n.v)).padStart(3, "0");
          },
        },
        0
      )
      .fromTo(bar, {scaleX: 0}, {scaleX: 1, duration: 1.4, ease: "power2.inOut"}, 0)
      .to(letters, {yPercent: -115, duration: 0.55, ease: "expo.in", stagger: 0.02}, 1.45)
      .to(el, {clipPath: "inset(0% 0% 100% 0%)", duration: 0.95, ease: "expo.inOut"}, 1.7);

    const skip = () => tl.progress(1);
    el.addEventListener("click", skip);
    return () => {
      el.removeEventListener("click", skip);
      tl.kill();
    };
  }, []);

  return (
    <div
      id="intro"
      ref={root}
      aria-hidden
      className="fixed inset-0 z-[100] flex-col justify-between bg-void p-6 sm:p-10"
      style={{clipPath: "inset(0% 0% 0% 0%)"}}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(60% 50% at 70% 30%, rgba(169,155,255,0.22), transparent 70%), radial-gradient(50% 40% at 20% 80%, rgba(255,139,209,0.18), transparent 70%)",
        }}
      />
      <p className="relative font-serif text-lg italic text-dim">{SITE.tagline}</p>
      {/* One line per word on phones, one line on wider screens. */}
      <p className="display relative flex flex-col text-[17vw] leading-[0.9] sm:flex-row sm:gap-[0.25em] sm:text-[9.4vw]">
        {SITE.name.split(" ").map((word) => (
          <span key={word} className="flex overflow-hidden pb-[0.05em]">
            {word.split("").map((ch, i) => (
              <span key={i} data-letter className="sheen-text inline-block">
                {ch}
              </span>
            ))}
          </span>
        ))}
      </p>
      <div className="relative">
        <div className="flex items-end justify-between">
          <span className="label">Loading the work</span>
          <span data-count className="display text-5xl tabular-nums sm:text-7xl">
            000
          </span>
        </div>
        <div className="mt-4 h-px w-full bg-line">
          <div data-bar className="h-px w-full origin-left" style={{background: "var(--foil)"}} />
        </div>
      </div>
    </div>
  );
}
