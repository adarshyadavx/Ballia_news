// Adds the English version to stories that do not have one yet, newest first.
//   npm run pipeline:translate              all published stories without English
//   npm run pipeline:translate -- --max=20  only the 20 newest
// Safe to stop and run again: finished stories are skipped. Stops when the AI quota runs out.
import { askJson, db, loadConfig, modelFor } from "./lib";

const max = Number(process.argv.find((a) => a.startsWith("--max="))?.split("=")[1]) || 1000;

const decode = (s: string) => s.replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Story HTML -> plain paragraphs. Images, links and formatting from hand-written stories are dropped
// in the English version; the Hindi one is unchanged.
const paragraphs = (html: string) =>
  html.split(/<\/p>|<br\s*\/?>|<\/h[1-6]>|<\/li>|<\/blockquote>/i).map((p) => decode(p.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim()).filter(Boolean);

type Out = { headline_en: string; summary_en: string; paragraphs_en: string[] };

async function main() {
  const supabase = db();
  const cfg = await loadConfig(supabase);
  const { data, error } = await supabase.from("news").select("id,headline,summary,content")
    .eq("status", "published").is("headline_en", null).order("published_at", { ascending: false }).limit(max);
  if (error) throw new Error(error.message);

  let done = 0, failed = 0;
  for (const n of data ?? []) {
    const paras = paragraphs(n.content);
    try {
      const out = await askJson<Out>(modelFor(cfg, "filter"),
        "You translate Hindi local news from Ballia, Uttar Pradesh into clear, natural news English. Keep every fact, name and number exactly; add nothing. " +
        "Use the usual English spelling of places (Ballia, Bansdih, Rasra, Belthara Road, Sikandarpur, Bairia).",
        `HEADLINE: ${n.headline}\nSUMMARY: ${n.summary}\nPARAGRAPHS (JSON array): ${JSON.stringify(paras)}\n\n` +
        `JSON keys: headline_en (max 80 characters), summary_en (one line), paragraphs_en (array, one English paragraph for each Hindi paragraph, same order).`,
        6000);
      if (!out?.headline_en || !Array.isArray(out.paragraphs_en) || !out.paragraphs_en.length) { failed++; console.log(`skip (no answer): ${n.headline}`); continue; }
      const { error: e } = await supabase.from("news").update({
        headline_en: out.headline_en.slice(0, 140),
        summary_en: (out.summary_en ?? "").slice(0, 320),
        content_en: out.paragraphs_en.map((p) => `<p>${esc(String(p).trim())}</p>`).join(""),
      }).eq("id", n.id);
      if (e) throw new Error(e.message);
      done++;
      console.log(`${done}. ${out.headline_en}`);
    } catch (e) {
      const msg = (e as Error).message;
      console.log(`error: ${n.headline.slice(0, 40)}: ${msg.slice(0, 120)}`);
      if (/free quota|rate limit/i.test(msg)) { console.log("Stopped: AI quota used up. Run again later to continue."); break; }
      failed++;
    }
  }
  console.log(`Translated ${done}, failed ${failed}, of ${data?.length ?? 0} stories without English.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
