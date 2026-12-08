import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co" }],
    // Some home networks (IPv6 NAT64) resolve Supabase to a 64:ff9b:: address, which Next.js treats as
    // private and refuses, so photos break in `next dev`. Allowed only in development; production keeps the check.
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
  },
  // The service worker must never be cached, or app users would keep an old version.
  async headers() {
    return [{
      source: "/sw.js",
      headers: [
        { key: "Content-Type", value: "application/javascript; charset=utf-8" },
        { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'" },
      ],
    }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
