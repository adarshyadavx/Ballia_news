const TZ = "Asia/Kolkata";
export type DateLang = "hi" | "en";
const loc = (lang: DateLang) => (lang === "en" ? "en-IN" : "hi-IN");

export function hindiDate(d: Date | string, lang: DateLang = "hi"): string {
  return new Date(d).toLocaleDateString(loc(lang), {
    timeZone: TZ, weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
}

export function shortDate(d: Date | string, lang: DateLang = "hi"): string {
  return new Date(d).toLocaleDateString(loc(lang), {
    timeZone: TZ, day: "numeric", month: "short", year: "numeric",
  });
}

export function hindiDateTime(d: Date | string, lang: DateLang = "hi"): string {
  const date = new Date(d);
  const t = date.toLocaleTimeString(loc(lang), { timeZone: TZ, hour: "numeric", minute: "2-digit" });
  return `${shortDate(date, lang)}, ${t}`;
}

// "2 घंटे पहले" / "2 hours ago". Pass `now` explicitly; only call from the browser or after dynamic data.
export function timeAgo(iso: string, now: number = Date.now(), lang: DateLang = "hi"): string {
  const en = lang === "en";
  const mins = Math.floor((now - new Date(iso).getTime()) / 60000);
  if (mins < 1) return en ? "just now" : "अभी अभी";
  if (mins < 60) return en ? `${mins} min ago` : `${mins} मिनट पहले`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return en ? `${hrs} ${hrs === 1 ? "hour" : "hours"} ago` : `${hrs} घंटे पहले`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return en ? `${days} ${days === 1 ? "day" : "days"} ago` : `${days} दिन पहले`;
  return shortDate(iso, lang);
}
