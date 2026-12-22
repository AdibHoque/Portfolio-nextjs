"use client";

import {useLight} from "@/lib/useLight";
import {switchLight} from "@/lib/light";

// The last thing on every page: the light switch.
export default function LastOneOut() {
  const night = useLight() === "night";
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
      <p className="cut cut-md">{night ? "Still up? The light is over here." : "Last one out, turn off the light."}</p>
      <button
        type="button"
        className="btn"
        onClick={(e) => {
          const b = e.currentTarget.getBoundingClientRect();
          switchLight({x: b.left + b.width / 2, y: b.top + b.height / 2});
        }}
      >
        {night ? "Light on" : "Light off"}
      </button>
    </div>
  );
}
