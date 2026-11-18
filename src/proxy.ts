import { NextResponse, type NextRequest } from "next/server";

/**
 * One canonical host, enforced at the proxy layer (Next 16 renamed middleware -> proxy).
 *
 * The site is reachable at three hostnames: www.africagrcsummit.com (canonical, apex 301s here
 * already at DNS/provider level), and the *.vercel.app deployment hosts. Duplicate hosts split
 * link equity and let a staging URL outrank (or attach itself to) the brand — this site's own OG
 * tags pointed at africa-grc-summit-2026.vercel.app for months, which is exactly how that harm
 * gets baked in. Anything not on the canonical host gets a 301, except Vercel's own preview and
 * internal hosts, which get a hard noindex instead (a redirect would break preview review).
 */
const CANONICAL_HOST = "www.africagrcsummit.com";

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").toLowerCase().split(":")[0];
  const isLocal = host === "localhost" || host === "127.0.0.1" || host.endsWith(".local");

  if (isLocal) return NextResponse.next();

  // Preview deployments stay reachable but never enter an index.
  if (host.endsWith(".vercel.app")) {
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  if (host !== CANONICAL_HOST) {
    const url = request.nextUrl.clone();
    url.host = CANONICAL_HOST;
    url.protocol = "https:";
    url.port = "";
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

/**
 * Skip static assets: middleware runs before every matched request, and an SEO redirect has no
 * business inspecting a JS chunk.
 */
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|mp4|xml|txt)$).*)"],
};
