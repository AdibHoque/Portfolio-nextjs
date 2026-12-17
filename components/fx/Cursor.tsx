"use client";

import {useEffect, useRef} from "react";
import gsap from "gsap";

// A two-part cursor for mouse users: a dot that tracks exactly and a ring
// that trails. Over links it swells; over anything with data-cursor="Label"
// it becomes a disc with that label (Play, View, Drag). Touch devices and
// reduced-motion visitors keep the system cursor.
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const html = document.documentElement;
    html.classList.add("has-cursor");

    const d = dot.current!;
    const r = ring.current!;
    gsap.set([d, r], {xPercent: -50, yPercent: -50});
    const dx = gsap.quickTo(d, "x", {duration: 0.12, ease: "power3"});
    const dy = gsap.quickTo(d, "y", {duration: 0.12, ease: "power3"});
    const rx = gsap.quickTo(r, "x", {duration: 0.55, ease: "power3"});
    const ry = gsap.quickTo(r, "y", {duration: 0.55, ease: "power3"});

    let state = "";
    const setState = (next: string, text = "") => {
      if (next === state && label.current?.textContent === text) return;
      state = next;
      if (label.current) label.current.textContent = text;
      gsap.to(r, {
        width: next === "label" ? 96 : next === "link" ? 64 : 36,
        height: next === "label" ? 96 : next === "link" ? 64 : 36,
        backgroundColor: next === "label" ? "rgba(244,240,255,1)" : "rgba(244,240,255,0)",
        duration: 0.45,
        ease: "expo.out",
      });
      gsap.to(d, {scale: next === "" ? 1 : 0, duration: 0.3});
      gsap.to(label.current, {opacity: next === "label" ? 1 : 0, duration: 0.25});
    };

    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      gsap.to([d, r], {opacity: 1, duration: 0.2, overwrite: "auto"});
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element;
      const labelled = t.closest<HTMLElement>("[data-cursor]");
      if (labelled) return setState("label", labelled.dataset.cursor);
      if (t.closest("a, button, [role=tab], label, summary")) return setState("link");
      setState("");
    };
    const leave = () => gsap.to([d, r], {opacity: 0, duration: 0.2});

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.addEventListener("pointerleave", leave);
    return () => {
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] hidden mix-blend-difference [.has-cursor_&]:block">
      <div
        ref={ring}
        className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(244,240,255,0.7)] opacity-0"
      >
        <span
          ref={label}
          className="text-[13px] font-bold text-void opacity-0"
          style={{fontVariationSettings: '"wdth" 120'}}
        />
      </div>
      <div
        ref={dot}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-text opacity-0"
      />
    </div>
  );
}
