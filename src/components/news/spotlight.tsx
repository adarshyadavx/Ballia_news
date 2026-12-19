import Image from "next/image";
import Link from "next/link";
import { config } from "@/lib/config";
import { L } from "@/lib/i18n";

type Spotlight = {
  enabled: boolean; slug: string; title: string; titleEn: string; text: string; textEn: string;
  image: string; imageAlt: string; video: string; videoStill: string;
  button: string; buttonEn: string; buttonLink: string;
};

// Poster + video at the top of the home page (config.json > homeSpotlight). Returns null when it is off.
export function getSpotlight(): Spotlight | null {
  const s = config.homeSpotlight as Spotlight;
  return s.enabled && s.slug && s.image && s.video ? s : null;
}

export function Spotlight({ s }: { s: Spotlight }) {
  const story = `/news/${s.slug}`;
  const frame = "aspect-[2/3] w-full rounded-xl bg-black object-contain";
  return (
    <section aria-label="विशेष / Spotlight" className="mb-10 grid gap-6 rounded-3xl border bg-card p-4 shadow-[var(--shadow-soft)] sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-10">
      <div className="order-2 lg:order-1 lg:col-span-5">
        <h2 className="text-2xl leading-[1.4] font-bold tracking-tight sm:text-3xl sm:leading-[1.4]">
          <Link href={story} className="transition-colors hover:text-primary"><L hi={s.title} en={s.titleEn} /></Link>
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground"><L hi={s.text} en={s.textEn} /></p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={s.buttonLink} target="_blank" rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"><L hi={s.button} en={s.buttonEn} /></a>
          <Link href={story} className="inline-flex h-11 items-center rounded-full border px-6 font-semibold transition-colors hover:bg-muted"><L hi="पूरी खबर पढ़ें" en="Read the full story" /></Link>
        </div>
      </div>
      <div className="order-1 mx-auto grid w-full max-w-2xl grid-cols-2 gap-3 sm:gap-4 lg:order-2 lg:col-span-7">
        <Link href={story} className="block">
          <Image src={s.image} alt={s.imageAlt} width={900} height={1350} unoptimized loading="eager" className={frame} />
        </Link>
        <video controls playsInline preload="none" poster={s.videoStill} width={720} height={1280} aria-label={`${s.title} - वीडियो / Video`} className={frame}>
          <source src={s.video} type="video/mp4" />
          <a href={s.video}>वीडियो देखें / Watch the video</a>
        </video>
      </div>
    </section>
  );
}
