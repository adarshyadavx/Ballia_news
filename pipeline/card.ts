// Headline card: the picture for a story that has no photo. Shows the category, the headline and
// the site's badge, so it can never show a wrong person or place.
import path from "node:path";
import type { SupabaseClient } from "@supabase/supabase-js";
import sharp from "sharp";
import { baseConfig } from "./lib";

const W = 1200, H = 675;
const M = 100; // wide margins: list thumbnails are 16:10 and crop the sides a little
const COLORS: Record<string, string> = {
  "ballia-city": "#c62f2b", tehsil: "#a8642a", crime: "#d9362e", politics: "#e2701c", education: "#1f7a8c",
  sports: "#2e8b57", agriculture: "#4c8a2f", culture: "#8a4fbf", jobs: "#2563c9", "uttar-pradesh": "#0f766e",
};
// The server that runs the pipeline has no Hindi font of its own, so one is kept in the repository.
const FONT = path.join(process.cwd(), "assets/fonts/NotoSansDevanagari.ttf");
const LOGO = path.join(process.cwd(), "public/logo.png");

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function line(content: string, px: number, color: string, width: number) {
  const input = await sharp({
    text: { text: `<span foreground="${color}">${esc(content)}</span>`, font: `Noto Sans Devanagari Bold ${px}`, fontfile: FONT, width, rgba: true, dpi: 72, wrap: "word", spacing: Math.round(px * 0.12) },
  }).png().toBuffer();
  const meta = await sharp(input).metadata();
  return { input, w: meta.width, h: meta.height };
}

export async function renderCard(headline: string, categorySlug: string): Promise<Buffer> {
  const label = baseConfig.categories.find((c) => c.slug === categorySlug)?.name ?? baseConfig.site.name;
  const color = COLORS[categorySlug] ?? "#c62f2b";

  // The largest size at which the whole headline fits between the label and the divider.
  let px = 78;
  let head = await line(headline, px, "#ffffff", W - 2 * M);
  while ((head.h > 265 || head.w > W - 2 * M) && px > 38) head = await line(headline, (px -= 4), "#ffffff", W - 2 * M);

  const chip = await line(label, 34, "#ffffff", 600);
  const name = await line(baseConfig.site.name, 40, "#ffffff", 600);
  const site = await line(new URL(baseConfig.site.url).hostname.replace(/^www\./, ""), 28, "#f2c14e", 600);
  const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b1a3a"/><stop offset="1" stop-color="#05070f"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
    <circle cx="1090" cy="40" r="330" fill="${color}" opacity=".20"/><circle cx="1150" cy="20" r="200" fill="${color}" opacity=".22"/>
    <rect width="${W}" height="12" fill="${color}"/>
    <rect x="${M}" y="82" width="${chip.w + 56}" height="${chip.h + 28}" rx="10" fill="${color}"/>
    <rect x="${M}" y="512" width="${W - 2 * M}" height="3" fill="#f2c14e" opacity=".75"/>
  </svg>`);
  const logo = await sharp(LOGO).resize(96, 96).png().toBuffer();

  return sharp(background).composite([
    { input: chip.input, left: M + 28, top: 96 },
    { input: head.input, left: M, top: 180 + Math.max(0, Math.round((305 - head.h) / 2)) },
    { input: logo, left: M, top: 542 },
    { input: name.input, left: M + 120, top: 546 },
    { input: site.input, left: M + 120, top: 546 + name.h + 12 },
  ]).jpeg({ quality: 88 }).toBuffer();
}

// Renders the card and puts it in the news-images bucket. Returns its public address.
export async function storeCard(supabase: SupabaseClient, headline: string, categorySlug: string): Promise<string | null> {
  const jpg = await renderCard(headline, categorySlug);
  const file = `cards/${new Date().getFullYear()}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const up = await supabase.storage.from("news-images").upload(file, jpg, { contentType: "image/jpeg", cacheControl: "31536000" });
  return up.error ? null : supabase.storage.from("news-images").getPublicUrl(file).data.publicUrl;
}
