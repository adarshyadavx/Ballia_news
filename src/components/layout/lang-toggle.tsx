"use client";
import { useLayoutEffect, useSyncExternalStore } from "react";
import { Languages } from "lucide-react";

export type Lang = "hi" | "en";

const read = (): Lang => (document.documentElement.classList.contains("lang-en") ? "en" : "hi");

function apply(lang: Lang) {
  const root = document.documentElement;
  root.classList.toggle("lang-en", lang === "en");
  root.lang = lang;
}

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
}

// Current language, for text that CSS cannot switch (placeholders, labels).
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => "hi");
}

export function setLang(lang: Lang) {
  apply(lang);
  try { localStorage.setItem("lang", lang); } catch {}
}

export function LangToggle({ className = "" }: { className?: string }) {
  const lang = useLang();
  // React resets <html> classes when it remounts in development; put the saved choice back.
  useLayoutEffect(() => {
    try { if (localStorage.getItem("lang") === "en") apply("en"); } catch {}
  }, []);
  const next: Lang = lang === "en" ? "hi" : "en";
  return (
    <button type="button" onClick={() => setLang(next)}
      aria-label={lang === "en" ? "हिंदी में पढ़ें" : "Read in English"} title={lang === "en" ? "हिंदी" : "English"}
      className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-sm font-semibold text-foreground/80 transition-colors hover:border-foreground/25 hover:bg-muted hover:text-foreground active:scale-95 ${className}`}>
      <Languages size={16} strokeWidth={1.75} />
      <span>{lang === "en" ? "हिंदी" : "English"}</span>
    </button>
  );
}
