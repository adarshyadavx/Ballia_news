import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { config } from "@/lib/config";
import { ServiceWorker } from "@/components/layout/service-worker";

const noto = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari", "latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Applies the saved theme before first paint so there is no flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme")||"system";var d=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;
// Same for the Hindi / English choice (see components/layout/lang-toggle.tsx).
const langScript = `(function(){try{if(localStorage.getItem("lang")==="en"){var r=document.documentElement;r.classList.add("lang-en");r.lang="en"}}catch(e){}})()`;

export const metadata: Metadata = {
  title: { default: config.site.name, template: `%s | ${config.site.name}` },
  description: config.site.tagline,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#16171a" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={config.site.language} className={`${inter.variable} ${noto.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {config.site.darkMode && <script dangerouslySetInnerHTML={{ __html: themeScript }} />}
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}<ServiceWorker /></body>
    </html>
  );
}
