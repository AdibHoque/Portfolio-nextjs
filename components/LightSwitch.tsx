"use client";

import {useEffect} from "react";
import {switchLight, tintBrowser} from "@/lib/light";
import {useLight} from "@/lib/useLight";

// Day or night, from anywhere on the site. The drawing is the lamp: lit up
// by day, turned low by night.
export default function LightSwitch({className = ""}: {className?: string}) {
  const light = useLight();
  const next = light === "night" ? "day" : "night";

  useEffect(() => tintBrowser(light), [light]);

  return (
    <button
      type="button"
      onClick={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        switchLight({x: b.left + b.width / 2, y: b.top + b.height / 2});
      }}
      className={`group inline-flex h-11 items-center gap-2 px-2 font-semibold ${className}`}
    >
      <svg
        viewBox="0 0 24 28"
        className="h-7 w-6 transition-[rotate] duration-500 ease-settle group-hover:rotate-[14deg]"
        style={{transformOrigin: "50% 0"}}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden
      >
        <path d="M12 0v7" />
        <circle cx="12" cy="16" r="9" fill={light === "night" ? "none" : "var(--lamp)"} />
        <path d="M4.2 11.8q7.8 2 15.6 0M3 16.4q9 2.6 18 0M4.6 21q7.4 2 14.8 0" strokeWidth="1.1" />
      </svg>
      {/* The word names what pressing it does. */}
      <span className="sr-only">Switch to </span>
      <span className="capitalize max-[350px]:sr-only">{next}</span>
    </button>
  );
}
