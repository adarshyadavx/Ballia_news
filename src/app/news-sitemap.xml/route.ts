import { connection } from "next/server";
import { config } from "@/lib/config";
import { getSitemapRows } from "@/lib/data";
import { siteUrl } from "@/lib/seo";

// Google News sitemap: only stories from the last 2 days, as Google asks.
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

export async function GET() {
  await connection();
  const cutoff = Date.now() - 2 * 24 * 3600 * 1000;
  const rows = (await getSitemapRows()).filter((n) => n.published_at && new Date(n.published_at).getTime() >= cutoff);
  const base = siteUrl();
  const urls = rows.map((n) => `<url>
<loc>${esc(`${base}/news/${encodeURIComponent(n.slug)}`)}</loc>
<news:news>
<news:publication><news:name>${esc(config.site.name)}</news:name><news:language>hi</news:language></news:publication>
<news:publication_date>${new Date(n.published_at).toISOString()}</news:publication_date>
<news:title>${esc(n.headline)}</news:title>
</news:news>
</url>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>`;
  return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
}
