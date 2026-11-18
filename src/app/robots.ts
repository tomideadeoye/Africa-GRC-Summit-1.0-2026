import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/**
 * robots.txt as a route, not a static file in /public — so the sitemap URL and the allow rules
 * can never drift from SITE_URL. Served at /robots.txt.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Admin is a control surface, not content. Disallow blocks the crawl; the
        // X-Robots-Tag header in next.config.ts also keeps it out of the index.
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
