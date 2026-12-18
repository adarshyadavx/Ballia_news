"use client";
import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { inApp } from "@/components/ads/in-app";
import { L } from "@/lib/i18n";

// "Save" for a story. Only inside the Android app. A signed-out customer is taken to sign-in first.
export function SaveButton({ newsId }: { newsId: string }) {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const path = usePathname();
  const [show, setShow] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!inApp()) return;
    setShow(true);
    let live = true;
    (async () => {
      const { data } = await supabase.auth.getUser();
      if (!live || !data.user) return;
      setSignedIn(true);
      const { data: row } = await supabase.from("saved_news").select("news_id").eq("news_id", newsId).maybeSingle();
      if (live) setSaved(!!row);
    })();
    return () => { live = false; };
  }, [supabase, newsId]);

  if (!show) return null;

  async function toggle() {
    if (!signedIn) { router.push(`/account?next=${encodeURIComponent(path)}`); return; }
    setBusy(true);
    if (saved) {
      const { error } = await supabase.from("saved_news").delete().eq("news_id", newsId);
      if (!error) setSaved(false);
    } else {
      const { error } = await supabase.from("saved_news").insert({ news_id: newsId });
      if (!error) setSaved(true);
    }
    setBusy(false);
  }

  const Icon = saved ? BookmarkCheck : Bookmark;
  return (
    <button type="button" onClick={toggle} disabled={busy} aria-pressed={saved}
      className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium text-foreground/80 transition-colors hover:border-foreground/25 hover:bg-muted hover:text-foreground active:scale-95 md:h-9">
      <Icon size={15} className={saved ? "text-primary" : ""} />
      {saved ? <L hi="सहेजा गया" en="Saved" /> : <L hi="सहेजें" en="Save" />}
    </button>
  );
}
