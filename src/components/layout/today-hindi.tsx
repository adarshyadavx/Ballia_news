"use client";
import { useEffect, useState } from "react";
import { hindiDate } from "@/lib/dates";
import { L } from "@/lib/i18n";

export function TodayHindi() {
  const [t, setT] = useState({ hi: "", en: "" });
  useEffect(() => { const d = new Date(); setT({ hi: hindiDate(d), en: hindiDate(d, "en") }); }, []);
  return <span suppressHydrationWarning><L hi={t.hi} en={t.en} /></span>;
}
