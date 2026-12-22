"use client";

import {useEffect, useState} from "react";
import css from "./Post.module.css";

// The post's headings, beside the text on wide screens. The one being read
// is marked: the last heading that has passed the upper third of the window.
export default function Contents({items}: {items: {id: string; text: string}[]}) {
  const [here, setHere] = useState<string>();

  useEffect(() => {
    const marks = items.flatMap((i) => document.getElementById(i.id) ?? []);
    const read = () => {
      const line = window.innerHeight * 0.35;
      setHere(marks.filter((m) => m.getBoundingClientRect().top < line).pop()?.id);
    };
    // Fires whenever a heading crosses that line, either way.
    const seen = new IntersectionObserver(read, {rootMargin: "0px 0px -65% 0px", threshold: [0, 1]});
    marks.forEach((m) => seen.observe(m));
    return () => seen.disconnect();
  }, [items]);

  return (
    <nav aria-label="In this post" className={css.contents}>
      <h2>In this post</h2>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={here === i.id ? "true" : undefined}>
              {i.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
