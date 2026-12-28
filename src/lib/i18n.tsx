"use client";
import type { ReactNode } from "react";
import { useLang } from "@/lib/lang";

// Hindi / English text. Only ONE language is put in the page: Hindi in the server HTML, and English
// once the reader has chosen it with the language button. When both were in the HTML, Google joined
// them in search results ("...हिरासत मेंMan Axed to Death..."). Without an English text, the Hindi
// one is shown in both modes. `l-hi` lets globals.css hide the Hindi for the moment before the switch.
export function L({ hi, en }: { hi: ReactNode; en?: ReactNode | null }) {
  const lang = useLang();
  if (en === null || en === undefined || en === "") return <>{hi}</>;
  return lang === "en" ? <span lang="en">{en}</span> : <span lang="hi" className="l-hi">{hi}</span>;
}

// Same for a block of HTML, such as a story body.
export function LHtml({ hi, en, className }: { hi: string; en?: string | null; className?: string }) {
  const lang = useLang();
  if (en === null || en === undefined) return <div className={className} dangerouslySetInnerHTML={{ __html: hi }} />;
  return lang === "en"
    ? <div key="en" lang="en" className={className} dangerouslySetInnerHTML={{ __html: en }} />
    : <div key="hi" lang="hi" className={`l-hi ${className ?? ""}`} dangerouslySetInnerHTML={{ __html: hi }} />;
}
