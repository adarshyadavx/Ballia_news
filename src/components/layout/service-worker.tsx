"use client";
import { useEffect } from "react";

// Registers public/sw.js (offline page). Production only, so `next dev` is never served stale files.
export function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
  }, []);
  return null;
}
