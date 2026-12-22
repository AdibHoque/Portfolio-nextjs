"use client";

import {useEffect, useRef, useState} from "react";
import css from "./Work.module.css";

// The row of folder tabs. The tab of the folder on top stands tallest;
// pressing one brings its folder to the top.
export default function FolderTabs({items}: {items: {id: string; label: string; short: string; paper: string}[]}) {
  const [on, setOn] = useState(0);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const marks = items.map((i) => document.getElementById(i.id));
      const line = window.innerHeight * 0.55;
      let top = 0;
      marks.forEach((m, i) => {
        if (m && m.getBoundingClientRect().top < line) top = i;
      });
      setOn(top);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, {passive: true});
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  useEffect(() => {
    const stack = nav.current?.closest("section");
    if (!stack) return;
    const folders = Array.from(stack.querySelectorAll<HTMLElement>("[data-folder]"));

    // The style sheet needs each folder's height to know where it can rest.
    const sized = new ResizeObserver(() => {
      folders.forEach((f) => f.style.setProperty("--tall", `${f.offsetHeight}px`));
      stack.style.setProperty("--last", `${folders[folders.length - 1].offsetHeight}px`);
    });
    folders.forEach((f) => sized.observe(f));

    // A link reached by keyboard brings its folder to rest. Left to itself,
    // the browser can stop where the next folder already covers the link.
    const onFocus = (e: FocusEvent) => {
      const link = e.target as HTMLElement;
      const folder = link.closest<HTMLElement>("[data-folder]");
      const mark = document.getElementById(folder?.dataset.folder ?? "");
      if (!folder || !mark || !link.matches(":focus-visible")) return;
      const {position, top} = getComputedStyle(folder);
      if (position === "sticky") window.scrollBy({top: mark.getBoundingClientRect().top - parseFloat(top)});
    };
    stack.addEventListener("focusin", onFocus);

    return () => {
      sized.disconnect();
      stack.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <nav ref={nav} aria-label="Apps" className={css.tabs} style={{"--count": items.length} as React.CSSProperties}>
      {items.map((item, i) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          aria-label={item.label}
          aria-current={i === on ? "true" : undefined}
          className={css.tab}
          style={{"--paper": `var(--${item.paper})`} as React.CSSProperties}
        >
          <span className="max-[819px]:hidden">{item.label}</span>
          <span className="min-[820px]:hidden">{item.short}</span>
        </a>
      ))}
    </nav>
  );
}
