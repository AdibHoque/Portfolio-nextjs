"use client";

import {useEffect, useRef} from "react";

// The toolkit as a slowly turning globe of names. Points sit on a Fibonacci
// sphere; each frame rotates them and sets their position, size and
// brightness by depth. The pointer steers the spin. Decorative: the same
// names are listed as text beside it.
export default function ToolSphere({items, className = ""}: {items: string[]; className?: string}) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const nodes = Array.from(el.querySelectorAll<HTMLElement>("[data-tool]"));
    const n = nodes.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const pts = nodes.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      return {x: Math.cos(t) * r, y, z: Math.sin(t) * r};
    });

    let ax = 0.35;
    let ay = 0;
    let vx = 0.0016;
    let vy = 0.0042;
    let tx = vx;
    let ty = vy;
    let raf = 0;
    let visible = true;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = () => {
      const R = el.clientWidth * 0.42;
      const cx = Math.cos(ax);
      const sx = Math.sin(ax);
      const cy = Math.cos(ay);
      const sy = Math.sin(ay);
      pts.forEach((p, i) => {
        // Rotate around Y, then X.
        const x1 = p.x * cy + p.z * sy;
        const z1 = -p.x * sy + p.z * cy;
        const y2 = p.y * cx - z1 * sx;
        const z2 = p.y * sx + z1 * cx;
        const depth = (z2 + 1) / 2; // 0 far, 1 near
        const s = 0.55 + depth * 0.75;
        const node = nodes[i];
        node.style.transform = `translate(-50%, -50%) translate3d(${x1 * R}px, ${y2 * R}px, 0) scale(${s})`;
        node.style.opacity = String(0.18 + depth * 0.82);
        node.style.zIndex = String(Math.round(depth * 100));
        node.style.filter = depth < 0.35 ? `blur(${(0.35 - depth) * 5}px)` : "none";
      });
    };

    const tick = () => {
      vx += (tx - vx) * 0.04;
      vy += (ty - vy) * 0.04;
      ax += vx;
      ay += vy;
      draw();
      if (visible) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      ty = nx * 0.03;
      tx = -ny * 0.03;
    };
    const onLeave = () => {
      tx = 0.0016;
      ty = 0.0042;
    };

    draw();
    if (reduce) return;

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    const ro = new ResizeObserver(draw);
    ro.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const tints = ["var(--pink)", "var(--lilac)", "var(--cyan)", "var(--mint)", "var(--gold)", "var(--text)"];

  return (
    <div ref={box} aria-hidden className={`relative aspect-square select-none ${className}`}>
      <div
        className="absolute inset-[18%] rounded-full opacity-60 blur-3xl"
        style={{background: "radial-gradient(circle, rgba(169,155,255,0.45), rgba(125,227,244,0.15) 55%, transparent 70%)"}}
      />
      <div className="absolute inset-[8%] rounded-full border border-line" />
      <div className="absolute inset-[8%] rounded-full border border-line [transform:rotateX(72deg)]" />
      {items.map((t, i) => (
        <span
          key={t}
          data-tool
          className="title absolute left-1/2 top-1/2 whitespace-nowrap text-[clamp(0.95rem,1.6vw,1.45rem)] will-change-transform"
          style={{color: tints[i % tints.length]}}
        >
          {t}
        </span>
      ))}
    </div>
  );
}
