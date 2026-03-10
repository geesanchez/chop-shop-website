import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://thechopshopwatsonville.com";
  const now = new Date();

  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/barbers`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/gallery`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/visit`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/queue`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/book`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
  ];
}
