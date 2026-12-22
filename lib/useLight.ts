"use client";

import {useSyncExternalStore} from "react";
import {LIGHT_EVENT, currentLight, type Light} from "@/lib/light";

function subscribe(onChange: () => void) {
  window.addEventListener(LIGHT_EVENT, onChange);
  return () => window.removeEventListener(LIGHT_EVENT, onChange);
}

// The light as React state. The server always renders day; the real value
// follows on hydration.
export function useLight(): Light {
  return useSyncExternalStore<Light>(subscribe, currentLight, () => "day");
}
