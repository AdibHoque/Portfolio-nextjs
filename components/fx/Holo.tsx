"use client";

import {useRef} from "react";

// A holographic card: it tilts toward the pointer and a foil sheen follows
// it (see `.holo` in globals.css). Tilt is skipped for reduced motion; the
// sheen still answers the pointer because it doesn't move anything.
export default function Holo({
  children,
  className = "",
  max = 10,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
  as?: "div" | "article" | "li";
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--rx", `${(0.5 - py) * max}deg`);
      el.style.setProperty("--ry", `${(px - 0.5) * max}deg`);
    }
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <Tag
      // The ref type is shared across the three tags.
      ref={ref as React.RefObject<HTMLDivElement & HTMLLIElement>}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`holo ${className}`}
    >
      {children}
    </Tag>
  );
}
