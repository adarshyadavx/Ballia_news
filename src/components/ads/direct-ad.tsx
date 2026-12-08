import Image from "next/image";
import { config } from "@/lib/config";
import { L } from "@/lib/i18n";

type DirectAdItem = { id: string; enabled: boolean; image: string; alt: string; link: string };

// Your own ads (config.json > directAds), separate from Adsterra. With several ads, each page
// shows one, chosen from `seed` (for example the story's slug) so they take turns.
export function DirectAd({ seed = "", className = "" }: { seed?: string; className?: string }) {
  const c = config.directAds as { enabled: boolean; items: DirectAdItem[] };
  const items = c.enabled ? c.items.filter((a) => a.enabled && a.image && a.link) : [];
  if (!items.length) return null;
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const ad = items[h % items.length];
  return (
    <aside aria-label="विज्ञापन / Advertisement" className={`my-6 ${className}`}>
      <div className="mb-1.5 text-center text-[11px] text-muted-foreground/80"><L hi="प्रायोजित / Sponsored" en="Sponsored" /></div>
      <a href={ad.link} target="_blank" rel="sponsored nofollow noopener noreferrer"
        className="mx-auto block max-w-sm overflow-hidden rounded-2xl ring-1 ring-foreground/10 transition-transform hover:scale-[1.01] active:scale-[0.99]">
        <Image src={ad.image} alt={ad.alt} width={900} height={900} sizes="(min-width: 1024px) 340px, 384px" className="h-auto w-full" />
      </a>
    </aside>
  );
}
