#!/usr/bin/env node
/**
 * IndexNow ping — tells Bing, Yandex, Seznam and Naver that URLs changed.
 *
 * Google does NOT participate in IndexNow; this is exactly why a 2024-era SEO checklist
 * misses it. It is the only push-based indexing channel for a site whose indexable change is
 * "a new page exists" rather than "a page was crawled again".
 *
 * Usage:
 *   node scripts/indexnow.mjs                     # ping every URL in sitemap.xml
 *   node scripts/indexnow.mjs https://host/a ...  # ping specific URLs
 *   node scripts/indexnow.mjs --dry               # show what would be sent
 *
 * The key must exist as https://<host>/<key>.txt — it does (public/<key>.txt, committed).
 */

const HOST = "www.africagrcsummit.com";
const KEY = "083fdb052cde007fc39926b57e594fb0";
const DRY = process.argv.includes("--dry");

const explicit = process.argv.slice(2).filter((a) => a.startsWith("http"));

async function urlsFromSitemap() {
  const res = await fetch(`https://${HOST}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const urlList = explicit.length ? explicit : await urlsFromSitemap();

if (DRY) {
  console.log(`[dry] ${urlList.length} urls → api.indexnow.org`);
  urlList.forEach((u) => console.log("  " + u));
  process.exit(0);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});

// 200 = accepted, 202 = accepted (key pending validation). Anything else needs a human.
console.log(`IndexNow ${res.status} ${res.statusText} — ${urlList.length} url(s)`);
if (![200, 202].includes(res.status)) process.exit(1);
