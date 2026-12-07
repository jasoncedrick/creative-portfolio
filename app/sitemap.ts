import { servicePages } from "@/lib/service-pages";
import type { MetadataRoute } from "next";
import { campaignStudies } from "@/lib/campaign-studies";
import { deepDives } from "@/lib/deep-dives";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jasoncedrickportfolio.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/videos`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...servicePages.map(({ slug }) => ({ url: `${SITE_URL}/services/${slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...[...Object.keys(deepDives), ...campaignStudies.map(s => s.slug)].map((slug) => ({
      url: `${SITE_URL}/work/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
