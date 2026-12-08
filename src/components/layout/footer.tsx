import Link from "next/link";
import { config } from "@/lib/config";
import { getCategories } from "@/lib/data";
import { AdSlot } from "@/components/ads/ad-slot";
import { CurrentYear } from "./current-year";
import { Smartlink } from "@/components/ads/smartlink";
import { Logo } from "./logo";
import { AREAS, categoryEn } from "@/lib/places";
import { L } from "@/lib/i18n";

type Cat = { name: string; slug: string };

const link = "text-muted-foreground transition-colors hover:text-foreground";

export function FooterView({ categories }: { categories: Cat[] }) {
  const social = Object.entries(config.social).filter(([, v]) => v);
  const labels: Record<string, string> = {
    facebook: "Facebook", youtube: "YouTube", whatsappChannel: "WhatsApp", x: "X", instagram: "Instagram",
  };
  return (
    <footer className="mt-12 border-t md:mt-20 bg-muted/30">
      <div className="shell py-12">
        <AdSlot slot="desktopFooter" />
        <AdSlot slot="mobileFooter" />
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tagline />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground"><L hi={`${config.site.tagline}। बलिया जिले की सटीक, भरोसेमंद और स्थानीय खबरें।`} en="Accurate, reliable local news from Ballia district, first." /></p>
            {social.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {social.map(([k, v]) => (
                  <li key={k}>
                    <a href={v} target="_blank" rel="noopener noreferrer"
                      className="inline-flex h-8 items-center rounded-full border px-3 text-sm text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground">{labels[k] ?? k}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="hidden md:col-span-4 md:block">
            <h3 className="text-sm font-semibold"><L hi="श्रेणियाँ" en="Sections" /></h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {categories.map((c) => (
                <li key={c.slug}><Link href={`/category/${c.slug}`} className={link}><L hi={c.name} en={categoryEn(c.slug)} /></Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold"><L hi="क्षेत्र की खबरें" en="News by area" /></h3>
            <ul className="mt-4 mb-8 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {AREAS.map((a) => <li key={a.slug}><Link href={`/area/${a.slug}`} className={link}><L hi={a.name} en={a.en} /></Link></li>)}
            </ul>
            <h3 className="text-sm font-semibold"><L hi="जानकारी" en="Information" /></h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/about" className={link}><L hi="हमारे बारे में" en="About us" /></Link></li>
              <li><Link href="/contact" className={link}><L hi="संपर्क करें" en="Contact" /></Link></li>
              <li><Link href="/privacy" className={link}><L hi="गोपनीयता नीति और शर्तें" en="Privacy and terms" /></Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-6"><Smartlink where="footer" /></div>
        <div className="mt-10 flex flex-col gap-2 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© <CurrentYear /> <L hi={`${config.site.name}. सर्वाधिकार सुरक्षित।`} en={`${config.site.nameEnglish}. All rights reserved.`} /></p>
          <p><L hi={config.contact.address} en="Ballia, Uttar Pradesh" /></p>
        </div>
      </div>
    </footer>
  );
}

export async function Footer() {
  return <FooterView categories={await getCategories()} />;
}
