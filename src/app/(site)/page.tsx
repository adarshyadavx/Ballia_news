import { Suspense } from "react";
import { PageSkeleton } from "@/components/layout/page-skeleton";
import Link from "next/link";
import { config } from "@/lib/config";
import { getCategories, getFeatured, getLatest, getMostRead, getVideoNews } from "@/lib/data";
import { NewsCard, SectionTitle } from "@/components/news/news-card";
import { NewsFeed } from "@/components/news/news-feed";
import { getSpotlight, Spotlight } from "@/components/news/spotlight";
import { AdSlot } from "@/components/ads/ad-slot";
import { DirectAd } from "@/components/ads/direct-ad";
import { pageMeta, siteJsonLd } from "@/lib/seo";
import { L } from "@/lib/i18n";
import { categoryEn } from "@/lib/places";

export const metadata = pageMeta(
  `${config.site.name} (${config.site.nameEnglish}) - बलिया की ताज़ा खबरें | Ballia Latest Hindi News`,
  "बलिया जिले की ताज़ा खबरें: बलिया सदर, बांसडीह, रसड़ा, बेल्थरा रोड, सिकंदरपुर और बैरिया से अपराध, राजनीति, शिक्षा, खेल और कृषि की हिंदी न्यूज़। Ballia news in Hindi, updated every hour.",
  "/",
  true,
);

async function HomePageContent() {
  const pageSize = config.homepage.latestNewsCount;
  const [featured, latest, cats, mostRead, videos] = await Promise.all([
    getFeatured(6),
    getLatest({ limit: pageSize }),
    getCategories(),
    getMostRead(),
    config.homepage.showVideoBlock ? getVideoNews(3) : Promise.resolve([]),
  ]);

  if (!latest.length && !featured.length) {
    return (
      <div className="shell shell-narrow py-28 text-center">
        <h1 className="text-2xl font-bold"><L hi="अभी कोई खबर नहीं है" en="No news yet" /></h1>
        <p className="mt-2 text-muted-foreground"><L hi="जल्द ही ताज़ा खबरें यहाँ दिखेंगी।" en="The latest news will appear here soon." /></p>
      </div>
    );
  }

  // The spotlight story already has its own block, so it is not repeated as the top story.
  const spot = getSpotlight();
  const [top, ...rest] = featured.filter((n) => n.slug !== spot?.slug);
  const homeCats = cats.filter((c) => c.show_on_home);
  const catBlocks = await Promise.all(homeCats.map(async (c) => ({ c, items: await getLatest({ limit: 4, categorySlug: c.slug }) })));

  return (
    <main className="shell rise py-8 lg:py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()).replace(/</g, "\\u003c") }} />
      <h1 className="sr-only">{config.site.name} ({config.site.nameEnglish}) - बलिया जिले की ताज़ा हिंदी खबरें</h1>
      {spot && <Spotlight s={spot} />}
      {top && (
        <section aria-label="मुख्य खबर / Top story" className="grid gap-8 border-b pb-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8"><NewsCard item={top} variant="hero" priority /></div>
          <div className="lg:col-span-4 lg:border-l lg:pl-10">
            <h2 className="mb-4 text-sm font-semibold text-muted-foreground"><L hi="मुख्य खबरें" en="Top stories" /></h2>
            {rest.slice(0, 4).map((n) => <NewsCard key={n.id} item={n} variant="text" />)}
          </div>
        </section>
      )}

      <DirectAd className="lg:hidden" seed="home" />

      <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 space-y-14 lg:col-span-8">
          <section>
            <SectionTitle><L hi="ताज़ा खबरें" en="Latest news" /></SectionTitle>
            <NewsFeed initial={latest} pageSize={pageSize}
              adEvery={config.ads.nativeBanner.homeEvery} maxAds={config.ads.nativeBanner.maxPerPage} />
          </section>

          {catBlocks.filter((b) => b.items.length).map(({ c, items }) => (
            <section key={c.slug}>
              <SectionTitle href={`/category/${c.slug}`}><L hi={c.name} en={categoryEn(c.slug)} /></SectionTitle>
              <div className="grid gap-8 md:grid-cols-2">
                <NewsCard item={items[0]} />
                <div>{items.slice(1).map((n) => <NewsCard key={n.id} item={n} variant="text" />)}</div>
              </div>
            </section>
          ))}

          {videos.length > 0 && (
            <section>
              <SectionTitle><L hi="वीडियो न्यूज़" en="Video news" /></SectionTitle>
              <div className="grid gap-6 sm:grid-cols-3">
                {videos.map((n) => <NewsCard key={n.id} item={n} play />)}
              </div>
            </section>
          )}
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-8 lg:sticky lg:top-32">
            <section className="rounded-2xl border bg-card p-6 shadow-[var(--shadow-soft)]">
              <h2 className="mb-2 text-lg font-bold tracking-tight"><L hi="सबसे ज़्यादा पढ़ी गई" en="Most read" /></h2>
              <ol>
                {mostRead.map((n, i) => (
                  <li key={n.id} className="group flex gap-4 border-b py-4 last:border-0 last:pb-0">
                    <span className="w-7 shrink-0 text-3xl leading-none font-bold text-muted-foreground/35 tabular-nums transition-colors group-hover:text-primary">{i + 1}</span>
                    <Link href={`/news/${n.slug}`} className="text-[0.95rem] leading-snug font-semibold transition-colors group-hover:text-primary"><L hi={n.headline} en={n.headline_en} /></Link>
                  </li>
                ))}
              </ol>
            </section>
            <DirectAd className="hidden lg:block" seed="home" />
            <AdSlot slot="sidebar" />
          </div>
        </aside>
      </div>
    </main>
  );
}

// Data loads inside Suspense so a client navigation shows the skeleton at once instead of waiting.
export default function HomePage() {
  return <Suspense fallback={<PageSkeleton />}><HomePageContent /></Suspense>;
}
