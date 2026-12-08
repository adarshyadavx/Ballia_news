"use client";
import { useEffect, useState } from "react";
import { shortDate, timeAgo } from "@/lib/dates";
import { L } from "@/lib/i18n";

// Server renders a fixed date; the browser then swaps in "2 घंटे पहले" / "2 hours ago".
export function TimeAgo({ iso }: { iso: string | null }) {
  const [t, setT] = useState(iso ? { hi: shortDate(iso), en: shortDate(iso, "en") } : { hi: "", en: "" });
  useEffect(() => {
    if (iso) setT({ hi: timeAgo(iso), en: timeAgo(iso, Date.now(), "en") });
  }, [iso]);
  return <time dateTime={iso ?? undefined}><L hi={t.hi} en={t.en} /></time>;
}
