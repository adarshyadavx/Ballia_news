import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { config } from "@/lib/config";
import { getLatest } from "@/lib/data";
import { decodeParam } from "@/lib/slug";
import { pageMeta } from "@/lib/seo";
import { AREAS, areaBySlug } from "@/lib/places";
import { L } from "@/lib/i18n";
import { PageSkeleton } from "@/components/layout/page-skeleton";
import { NewsFeed } from "@/components/news/news-feed";
import { AdSlot } from "@/components/ads/ad-slot";
import { DirectAd } from "@/components/ads/direct-ad";

type Props = { params: Promise<{ slug: string }> };
const PAGE = 12;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = areaBySlug(decodeParam((await params).slug));
  if (!a) return { title: "क्षेत्र नहीं मिला" };
  return pageMeta(
    `${a.name} समाचार - ${a.name}, बलिया की ताज़ा खबरें (${a.en} News)`,
    `${a.name} (बलिया) की ताज़ा खबरें: अपराध, हादसे, राजनीति, शिक्षा, किसान और प्रशासन की हिंदी न्यूज़। Latest ${a.en}, Ballia news in Hindi.`,
    `/area/${a.slug}`,
  );
}

async function AreaPageContent({ params }: Props) {
  const a = areaBySlug(decodeParam((await params).slug));
  if (!a) notFound();
  const items = await getLatest({ limit: PAGE, area: a.name });

  return (
    <main className="shell rise py-8 lg:py-10">
      <header className="mb-10 border-b pb-8">
        <p className="inline-flex items-center gap-1 text-sm font-medium text-primary"><MapPin size={14} /> <L hi="क्षेत्र" en="Area" /></p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl"><L hi={`${a.name} समाचार`} en={`${a.en} News`} /></h1>
        <p className="mt-2 max-w-2xl text-muted-foreground"><L hi={`${a.name}, बलिया की ताज़ा खबरें: अपराध, हादसे, राजनीति, शिक्षा, किसान और प्रशासन से जुड़ी हर खबर।`} en={`The latest news from ${a.en}, Ballia: crime, accidents, politics, education, farming and administration.`} /></p>
      </header>

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-8">
          <DirectAd className="mt-0 lg:hidden" seed={a.slug} />
          {items.length === 0 ? (
            <p className="rounded-2xl border border-dashed py-20 text-center text-muted-foreground"><L hi="अभी कोई खबर नहीं है" en="No news yet" /></p>
          ) : (
            <NewsFeed initial={items} pageSize={PAGE} areaSlug={a.slug}
              adEvery={config.ads.nativeBanner.categoryEvery} maxAds={config.ads.nativeBanner.maxPerPage} />
          )}
        </div>
        <aside className="lg:col-span-4">
          <div className="space-y-8 lg:sticky lg:top-32">
            <section className="rounded-2xl border bg-card p-6 shadow-[var(--shadow-soft)]">
              <h2 className="mb-4 text-lg font-bold tracking-tight"><L hi="अन्य क्षेत्र" en="Other areas" /></h2>
              <ul className="flex flex-wrap gap-2">
                {AREAS.filter((x) => x.slug !== a.slug).map((x) => (
                  <li key={x.slug}>
                    <Link href={`/area/${x.slug}`} className="inline-flex h-8 items-center rounded-full bg-muted px-3.5 text-sm text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"><L hi={x.name} en={x.en} /></Link>
                  </li>
                ))}
              </ul>
            </section>
            <DirectAd className="hidden lg:block" seed={a.slug} />
            <AdSlot slot="sidebar" className="lg:static" />
          </div>
        </aside>
      </div>
    </main>
  );
}

// Data loads inside Suspense so a client navigation shows the skeleton at once instead of waiting.
export default function AreaPage(props: Props) {
  return <Suspense fallback={<PageSkeleton />}><AreaPageContent {...props} /></Suspense>;
}
