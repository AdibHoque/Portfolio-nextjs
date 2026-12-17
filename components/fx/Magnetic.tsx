"use client";

import {useRef} from "react";
import gsap from "gsap";

// Pulls its child toward the pointer while the pointer is near, then lets
// it spring back. Mouse only; nothing happens for touch or reduced motion.
export default function Magnetic({
  children,
  strength = 0.4,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    gsap.to(el, {x, y, duration: 0.6, ease: "power3.out"});
  };
  const onLeave = () => {
    if (ref.current) gsap.to(ref.current, {x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.35)"});
  };

  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </span>
  );
}
