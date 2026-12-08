import type { MetadataRoute } from "next";
import { config } from "@/lib/config";

// Makes the site installable and is what the Android app (TWA) is built from.
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: `${config.site.name} - ${config.site.nameEnglish}`,
    short_name: config.site.name,
    description: "बलिया जिले की ताज़ा हिंदी खबरें: अपराध, राजनीति, शिक्षा, खेल, कृषि और हर तहसील की खबर।",
    // ?source=app lets the site know it runs inside the app (see components/ads/in-app.ts).
    start_url: "/?source=app",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    lang: "hi",
    dir: "ltr",
    background_color: "#0b1a3a",
    theme_color: "#0b1a3a",
    categories: ["news"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
