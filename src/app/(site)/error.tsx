"use client";
import { L } from "@/lib/i18n";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="shell shell-narrow py-28 text-center">
      <h1 className="text-2xl font-bold tracking-tight"><L hi="कुछ गड़बड़ हो गई" en="Something went wrong" /></h1>
      <p className="mt-2 text-muted-foreground"><L hi="कृपया थोड़ी देर बाद दोबारा कोशिश करें।" en="Please try again in a little while." /></p>
      <button onClick={reset} className="mt-6 inline-flex h-11 cursor-pointer items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"><L hi="दोबारा कोशिश करें" en="Try again" /></button>
    </div>
  );
}
