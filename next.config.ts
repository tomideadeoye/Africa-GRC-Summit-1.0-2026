import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Nothing about this site's version is useful to a visitor or a crawler.
  poweredByHeader: false,

  async headers() {
    return [
      {
        // robots.txt also disallows /admin; this header is what actually keeps a disallowed
        // URL out of the index when it has been linked from somewhere.
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
