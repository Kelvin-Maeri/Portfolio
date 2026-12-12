import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://kelvinmaeri.vercel.app",
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}