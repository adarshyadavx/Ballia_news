import Link from "next/link";
import { config } from "@/lib/config";
import { Smartlink } from "@/components/ads/smartlink";
import { LogoMark } from "@/components/layout/logo";
import { L } from "@/lib/i18n";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-4 text-center">
      <LogoMark size={48} />
      <div className="mt-8 text-7xl font-bold tracking-tight text-muted-foreground/40">404</div>
      <h1 className="mt-2 text-2xl font-bold tracking-tight"><L hi="यह पृष्ठ नहीं मिला" en="Page not found" /></h1>
      <p className="mt-2 text-muted-foreground"><L hi="शायद लिंक गलत है या खबर हटा दी गई है।" en="The link may be wrong, or the story was removed." /></p>
      <Link href="/" className="mt-8 inline-flex h-11 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"><L hi={`${config.site.name} के मुख्य पृष्ठ पर जाएँ`} en={`Go to the ${config.site.nameEnglish} home page`} /></Link>
      <div className="mt-8"><Smartlink where="404" /></div>
    </main>
  );
}
