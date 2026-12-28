"use client";
import { useSyncExternalStore } from "react";

export type Lang = "hi" | "en";

// The chosen language lives in the class on <html> (set before first paint, see app/layout.tsx).
// One observer is shared by every text on the page.
const listeners = new Set<() => void>();
let observer: MutationObserver | null = null;

const read = (): Lang => (document.documentElement.classList.contains("lang-en") ? "en" : "hi");

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!observer) {
    observer = new MutationObserver(() => listeners.forEach((l) => l()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  }
  return () => {
    listeners.delete(cb);
    if (!listeners.size) { observer?.disconnect(); observer = null; }
  };
}

// Always "hi" on the server, so the HTML that search engines read is Hindi only.
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => "hi");
}
