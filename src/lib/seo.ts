import type { Metadata } from "next";
import { config } from "@/lib/config";
import type { NewsItem } from "@/lib/data";

export const siteUrl = () => config.site.url.replace(/\/$/, "");

export function absolute(src: string): string {
  if (/^https?:\/\//.test(src)) return src;
  return `${siteUrl()}${src.startsWith("/") ? "" : "/"}${src}`;
}

// WhatsApp, Facebook and X do not show SVG pictures, so a story that only has a drawing (or no
// picture) is shared with the site's logo (public/share.jpg, a small square copy of the badge).
function shareImage(src: string | null | undefined) {
  const own = src && !/\.svg(\?|$)/i.test(src);
  return { url: absolute(own ? src : "/share.jpg"), isLogo: !own };
}

// `absolute` skips the "| बलिया न्यूज़" ending, for titles that already start with the site name.
export function pageMeta(title: string, description: string, path: string, absoluteTitle = false): Metadata {
  const logo = { url: absolute("/share.jpg"), width: 800, height: 800, alt: config.site.name };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: `${siteUrl()}${path}` },
    openGraph: { title, description, url: `${siteUrl()}${path}`, siteName: config.site.name, locale: "hi_IN", type: "website", images: [logo] },
    twitter: { card: "summary", title, description, images: [logo.url] },
  };
}

// Tells Google who publishes the site and lets it show a search box for the site.
export function siteJsonLd() {
  const sameAs = Object.values(config.social).filter(Boolean);
  return [
    {
      "@context": "https://schema.org",
      "@type": "NewsMediaOrganization",
      "@id": `${siteUrl()}/#org`,
      name: config.site.name,
      alternateName: [config.site.nameEnglish, "बलिया न्यूज", "ballianews.live"],
      url: siteUrl(),
      logo: { "@type": "ImageObject", url: absolute(config.site.logo), width: 512, height: 512 },
      email: config.contact.email,
      areaServed: { "@type": "AdministrativeArea", name: "बलिया जिला, उत्तर प्रदेश (Ballia district, Uttar Pradesh)" },
      address: { "@type": "PostalAddress", addressLocality: "Ballia", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
      inLanguage: "hi",
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl()}/#website`,
      name: config.site.name,
      alternateName: [config.site.nameEnglish, "बलिया न्यूज", "ballianews.live"],
      url: `${siteUrl()}/`,
      inLanguage: "hi",
      publisher: { "@id": `${siteUrl()}/#org` },
      potentialAction: { "@type": "SearchAction", target: `${siteUrl()}/search?q={search_term_string}`, "query-input": "required name=search_term_string" },
    },
  ];
}

export function newsMeta(n: NewsItem): Metadata {
  const url = `${siteUrl()}/news/${n.slug}`;
  const img = shareImage(n.main_image);
  return {
    title: n.headline,
    description: n.summary,
    alternates: { canonical: url },
    openGraph: {
      title: n.headline, description: n.summary, url, siteName: config.site.name, locale: "hi_IN",
      type: "article", publishedTime: n.published_at ?? undefined, modifiedTime: n.updated_at,
      images: [{ url: img.url, alt: n.headline, ...(img.isLogo ? { width: 800, height: 800 } : {}) }],
    },
    // The wide card would cut off the top and bottom of the square logo.
    twitter: { card: img.isLogo ? "summary" : "summary_large_image", title: n.headline, description: n.summary, images: [img.url] },
  };
}

export function newsJsonLd(n: NewsItem) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: n.headline,
    description: n.summary,
    image: [shareImage(n.main_image).url],
    datePublished: n.published_at,
    dateModified: n.updated_at,
    // A story without a named reporter is by the organisation, not by a person called "बलिया न्यूज़".
    author: !n.is_auto && n.writer_name && n.writer_name !== config.site.name
      ? { "@type": "Person", name: n.writer_name }
      : { "@type": "Organization", name: n.writer_name || config.site.name, ...(!n.writer_name || n.writer_name === config.site.name ? { url: `${siteUrl()}/about` } : {}) },
    publisher: { "@type": "NewsMediaOrganization", "@id": `${siteUrl()}/#org`, name: config.site.name, logo: { "@type": "ImageObject", url: absolute(config.site.logo) } },
    ...(n.area ? { contentLocation: { "@type": "Place", name: `${n.area}, बलिया, उत्तर प्रदेश` } } : {}),
    mainEntityOfPage: `${siteUrl()}/news/${n.slug}`,
  };
}

// Home > section > story, so search results can show the path instead of the long web address.
export function breadcrumbJsonLd(n: NewsItem) {
  const steps = [
    { name: "मुख्य पृष्ठ", url: `${siteUrl()}/` },
    ...(n.category ? [{ name: n.category.name, url: `${siteUrl()}/category/${n.category.slug}` }] : []),
    { name: n.headline, url: `${siteUrl()}/news/${encodeURIComponent(n.slug)}` },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: steps.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, item: s.url })),
  };
}
