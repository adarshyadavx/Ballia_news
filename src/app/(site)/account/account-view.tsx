"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { Bookmark, LogOut, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { NewsCard } from "@/components/news/news-card";
import type { NewsItem } from "@/lib/data";
import { L } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

const SAVED_SELECT = "created_at, news:news_id(id,slug,headline,headline_en,summary,summary_en,main_image,published_at,category:categories(name,slug))";

// Sign-in is optional: nothing on the site needs it. It only adds saved stories.
export function AccountView() {
  const supabase = useMemo(() => createClient(), []);
  const params = useSearchParams();
  const next = params.get("next") ?? "/account";
  const [user, setUser] = useState<User | null | undefined>(undefined); // undefined = still checking
  const [saved, setSaved] = useState<NewsItem[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState<string | null>(params.get("error") ? "signin" : null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, [supabase]);

  const loadSaved = useCallback(async () => {
    const { data } = await supabase.from("saved_news").select(SAVED_SELECT).order("created_at", { ascending: false }).limit(100);
    setSaved(((data ?? []) as unknown as { news: NewsItem | null }[]).map((r) => r.news).filter((n): n is NewsItem => !!n));
  }, [supabase]);
  useEffect(() => { if (user) loadSaved(); else setSaved(null); }, [user, loadSaved]);

  async function signIn() {
    setBusy(true); setError(null);
    const { error: e } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next.startsWith("/") ? next : "/account")}` },
    });
    if (e) { setError("signin"); setBusy(false); }
  }

  async function signOut() { setBusy(true); await supabase.auth.signOut(); setBusy(false); }

  async function deleteAccount() {
    setBusy(true); setError(null);
    const { error: e } = await supabase.rpc("delete_my_account");
    if (e) { setError("delete"); setBusy(false); return; }
    await supabase.auth.signOut();
    setConfirmDelete(false); setBusy(false);
  }

  const box = "rounded-2xl border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-8";
  return (
    <main className="shell shell-narrow rise py-10 lg:py-14">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl"><L hi="मेरा खाता" en="My account" /></h1>

      {error === "signin" && (
        <p role="alert" className="mt-4 rounded-xl bg-destructive/10 p-3 text-sm font-medium text-destructive">
          <L hi="साइन-इन नहीं हो सका। कृपया फिर कोशिश करें।" en="Sign-in did not work. Please try again." />
        </p>
      )}
      {error === "delete" && (
        <p role="alert" className="mt-4 rounded-xl bg-destructive/10 p-3 text-sm font-medium text-destructive">
          <L hi="खाता हटाया नहीं जा सका। कृपया बाद में कोशिश करें।" en="The account could not be deleted. Please try again later." />
        </p>
      )}

      {user === undefined && <p className="mt-8 text-muted-foreground"><L hi="लोड हो रहा है…" en="Loading…" /></p>}

      {user === null && (
        <section className={`${box} mt-8`}>
          <p className="text-lg font-semibold"><L hi="साइन-इन ज़रूरी नहीं है" en="Signing in is optional" /></p>
          <p className="mt-2 text-muted-foreground">
            <L hi="बिना साइन-इन के आप सारी खबरें पढ़ सकते हैं। साइन-इन करने पर आप खबरें सहेज सकते हैं और उन्हें किसी भी फ़ोन पर देख सकते हैं।"
              en="You can read all the news without signing in. If you sign in, you can save stories and see them on any phone." />
          </p>
          <Button type="button" size="lg" className="mt-6 w-full" disabled={busy} onClick={signIn}>
            <L hi="Google से साइन-इन करें" en="Continue with Google" />
          </Button>
          <Link href="/" className="mt-3 block text-center text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground">
            <L hi="बिना साइन-इन के आगे बढ़ें" en="Continue without signing in" />
          </Link>
          <p className="mt-5 text-xs text-muted-foreground">
            <L hi="हम केवल आपका नाम और ईमेल लेते हैं। देखें:" en="We only receive your name and email. See our" />{" "}
            <Link href="/privacy" className="underline underline-offset-2"><L hi="गोपनीयता नीति" en="privacy policy" /></Link>
          </p>
        </section>
      )}

      {user && (
        <>
          <section className={`${box} mt-8 flex flex-wrap items-center justify-between gap-4`}>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold">{String(user.user_metadata?.full_name ?? user.user_metadata?.name ?? "")}</p>
              <p className="truncate text-sm text-muted-foreground">{user.email}</p>
            </div>
            <Button type="button" variant="outline" disabled={busy} onClick={signOut}>
              <LogOut size={16} /> <L hi="साइन-आउट" en="Sign out" />
            </Button>
          </section>

          <h2 className="mt-10 mb-4 flex items-center gap-2 text-xl font-bold tracking-tight">
            <Bookmark size={20} /> <L hi="सहेजी गई खबरें" en="Saved stories" />
          </h2>
          {saved === null && <p className="text-muted-foreground"><L hi="लोड हो रहा है…" en="Loading…" /></p>}
          {saved && saved.length === 0 && (
            <p className="rounded-2xl border border-dashed py-12 text-center text-muted-foreground">
              <L hi="अभी कोई खबर सहेजी नहीं गई। किसी खबर में “सहेजें” दबाएँ।" en="No saved stories yet. Tap “Save” on any story." />
            </p>
          )}
          {saved?.map((n) => <NewsCard key={n.id} item={n} variant="row" />)}

          <section className="mt-14 border-t pt-8">
            <h2 className="text-lg font-bold tracking-tight"><L hi="खाता हटाएँ" en="Delete account" /></h2>
            <p className="mt-1 text-sm text-muted-foreground">
              <L hi="इससे आपका खाता और सहेजी गई सभी खबरें हमेशा के लिए हट जाएँगी।" en="This permanently removes your account and all your saved stories." />
            </p>
            {!confirmDelete ? (
              <Button type="button" variant="outline" className="mt-4" onClick={() => setConfirmDelete(true)}>
                <Trash2 size={16} /> <L hi="मेरा खाता हटाएँ" en="Delete my account" />
              </Button>
            ) : (
              <div className="mt-4 flex flex-wrap items-center gap-3" role="alertdialog">
                <span className="text-sm font-semibold"><L hi="क्या आप सच में खाता हटाना चाहते हैं?" en="Delete your account for good?" /></span>
                <Button type="button" variant="destructive" disabled={busy} onClick={deleteAccount}><L hi="हाँ, हटाएँ" en="Yes, delete" /></Button>
                <Button type="button" variant="outline" disabled={busy} onClick={() => setConfirmDelete(false)}><L hi="रद्द करें" en="Cancel" /></Button>
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}
