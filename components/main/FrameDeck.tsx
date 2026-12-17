"use client";

import Image from "next/image";
import {useRef, useState} from "react";
import {frames} from "@/constants/films";

// One frame that takes the exact shape of each kind of work: a browser
// screenshot, a 9:16 reel, a 16:9 film. It sits in a square matte, so its
// width and height are plain percentages of the matte's inner square, and
// switching tabs animates the frame from one shape to the next.
function box(ratio: number) {
  return ratio >= 1
    ? {width: "100%", height: `${100 / ratio}%`}
    : {width: `${ratio * 100}%`, height: "100%"};
}

export default function FrameDeck() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = frames[active];

  const select = (i: number) => {
    const next = (i + frames.length) % frames.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: frames.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key]);
    }
  };

  return (
    <div className="w-full">
      <div
        role="tabpanel"
        id="frame-panel"
        aria-labelledby={`frame-tab-${current.id}`}
      >
        <div className="relative mx-auto aspect-square w-full max-w-[600px] rounded-[10px] bg-velvet-raised">
          <div className="absolute inset-[7%]">
            <div
              className="shutter absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[4px] bg-velvet shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] transition-[width,height] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)]"
              style={{...box(current.ratio), ["--d" as string]: "380ms"}}
            >
              {frames.map((f, i) => (
                <Image
                  key={f.id}
                  src={f.src}
                  alt={i === active ? f.alt : ""}
                  aria-hidden={i !== active}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1240px) 600px, (min-width: 1024px) 48vw, 92vw"
                  className={`object-cover transition-opacity duration-500 ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <p
          aria-live="polite"
          className="mx-auto mt-5 max-w-[600px] font-serif text-[15px] italic leading-snug text-muted-dark"
        >
          {current.caption}
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Formats"
        onKeyDown={onKeyDown}
        className="mx-auto mt-5 flex w-full max-w-[600px] gap-1 rounded-full border border-line-dark p-1"
      >
        {frames.map((f, i) => {
          const selected = i === active;
          return (
            <button
              key={f.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`frame-tab-${f.id}`}
              aria-selected={selected}
              aria-controls="frame-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`flex flex-1 items-baseline justify-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
                selected ? "bg-blush text-velvet" : "text-muted-dark hover:text-blush"
              }`}
            >
              {f.label}
              {f.format && (
                <span className={`text-xs font-normal ${selected ? "text-muted" : ""}`}>
                  {f.format}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
