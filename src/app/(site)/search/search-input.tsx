"use client";
import { useLang } from "@/components/layout/lang-toggle";

// The placeholder is an attribute, so CSS cannot switch it; read the language instead.
export function SearchInput({ q, className }: { q: string; className: string }) {
  const en = useLang() === "en";
  return (
    <input name="q" defaultValue={q} autoFocus={!q} className={className}
      placeholder={en ? "Type a headline, summary or tag" : "शीर्षक, सारांश या टैग लिखें"} aria-label={en ? "Search" : "खोज"} />
  );
}
