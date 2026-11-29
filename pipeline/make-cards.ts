// Headline cards for stories that still show a drawing.
//   npm run pipeline:cards              preview only: writes files to public/card-preview, changes nothing online
//   npm run pipeline:cards -- --apply   uploads the cards and updates the stories
import { mkdir, writeFile } from "node:fs/promises";
import { renderCard, storeCard } from "./card";
import { db } from "./lib";

const apply = process.argv.includes("--apply");

async function main() {
  const supabase = db();
  const { data, error } = await supabase.from("news")
    .select("id,headline,category:categories(slug)")
    .eq("image_type", "default").like("main_image", "/samples/%")
    .order("created_at", { ascending: false }).limit(1000);
  if (error) throw new Error(error.message);
  if (!apply) await mkdir("public/card-preview", { recursive: true });

  const ids: string[] = [];
  for (const n of data ?? []) {
    const category = (n.category as unknown as { slug: string } | null)?.slug ?? "ballia-city";
    if (!apply) {
      await writeFile(`public/card-preview/${n.id}.jpg`, await renderCard(n.headline, category));
      ids.push(n.id);
      continue;
    }
    const url = await storeCard(supabase, n.headline, category);
    if (!url) { console.error(`upload failed: ${n.headline}`); continue; }
    const saved = await supabase.from("news").update({ main_image: url, image_caption: null }).eq("id", n.id);
    if (saved.error) throw new Error(saved.error.message);
    ids.push(n.id);
  }
  if (!apply) await writeFile("public/card-preview/index.json", JSON.stringify(ids));
  console.log(`${apply ? "Updated" : "Previewed"} ${ids.length} of ${data?.length ?? 0} stories.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
