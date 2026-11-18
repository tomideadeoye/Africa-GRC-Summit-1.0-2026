import type { JSX } from "react";
import { serializeJsonLd } from "@/lib/seo";

/**
 * One JSON-LD @graph per page. Server component — the markup ships in the HTML, which is what
 * crawlers read. Never put this inside a "use client" component: anything that depends on
 * hydration is invisible to the first crawl.
 */
export default function JsonLd({ data }: { data: object }): JSX.Element {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
