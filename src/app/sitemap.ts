import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { webinars } from "@/data/webinars";

/**
 * The crawl map. Anchors (#about, #venue) are NOT entries — they are fragments of "/" and
 * Google treats them as the same URL, so listing them only creates duplicate-content noise.
 *
 * lastModified is a real editorial date per route, not `new Date()`: a build-time timestamp
 * tells Google every page changed on every deploy, which is a signal that gets ignored.
 *
 * changefreq and priority are intentionally omitted — Google has confirmed it ignores both.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const newestEpisode = webinars
    .map((episode) => episode.date)
    .sort()
    .at(-1);

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(newestEpisode ?? "2026-10-22"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/webinars`,
      lastModified: new Date(newestEpisode ?? "2026-11-07"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    // One entry per episode: these are the pages that can capture non-brand queries
    // ("GRC webinar risk registers", presenter names) the homepage never will.
    ...webinars.map((episode) => ({
      url: `${SITE_URL}/webinars/${episode.slug}`,
      lastModified: new Date(episode.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    {
      // Leaf URL for the 2026 edition: where the Event markup lives.
      url: `${SITE_URL}/2026`,
      lastModified: new Date("2026-10-22"),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/register`,
      lastModified: new Date("2026-10-22"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}
