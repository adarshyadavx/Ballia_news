import type { ReactNode } from "react";

// Hindi / English text. Both are in the page; CSS shows the one chosen with the language button
// (html.lang-en). Without an English text, the Hindi one is shown in both modes.
export function L({ hi, en }: { hi: ReactNode; en?: ReactNode | null }) {
  if (en === null || en === undefined || en === "") return <>{hi}</>;
  return (
    <>
      <span lang="hi" className="l-hi">{hi}</span>
      <span lang="en" className="l-en">{en}</span>
    </>
  );
}

// Same for a block of HTML, such as a story body.
export function LHtml({ hi, en, className }: { hi: string; en?: string | null; className?: string }) {
  if (en === null || en === undefined) return <div className={className} dangerouslySetInnerHTML={{ __html: hi }} />;
  return (
    <>
      <div lang="hi" className={`l-hi ${className ?? ""}`} dangerouslySetInnerHTML={{ __html: hi }} />
      <div lang="en" className={`l-en ${className ?? ""}`} dangerouslySetInnerHTML={{ __html: en }} />
    </>
  );
}
