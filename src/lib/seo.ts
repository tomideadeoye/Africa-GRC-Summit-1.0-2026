/**
 * SEO single source of truth.
 *
 * Every metadata export, sitemap entry and JSON-LD node reads from here — so the canonical
 * host, the event facts and the brand strings exist once. Change the domain or the dates in
 * this file and robots.ts / sitemap.ts / layout.tsx / opengraph-image.tsx all follow.
 *
 * Playbook: orion-horizon/data/runbooks/seo-playbook.json
 */

export const CANONICAL_HOST = "www.africagrcsummit.com";
export const SITE_URL = `https://${CANONICAL_HOST}`;

export const SITE = {
  name: "Africa GRC Summit",
  shortName: "Africa GRC",
  legalName: "AAA Global Advisory and Consultancy Ltd",
  title: "Africa GRC Summit 1.0 (2026)",
  tagline: "Africa's Executive Forum for Governance and Digital Trust",
  description:
    "Africa GRC Summit 1.0 — Africa's executive forum for governance, risk and compliance. Two days of board-level sessions on AI accountability, risk intelligence and digital trust in African financial systems.",
  locale: "en_NG",
  language: "en",
  logo: "/branding/logo-main.png",
  ogImage: "/og-image.jpg",
  foundedBy: {
    name: "Anifat Atanda",
    honorificSuffix: "FCCA, CISA, GRCP, CFE",
    jobTitle: "Founder & Summit Convener",
  },
  sameAs: [
    "https://www.linkedin.com/company/africa-grc-summit",
    "https://www.youtube.com/@AfricaGRC",
  ],
  keywords: [
    "Africa GRC Summit",
    "GRC summit Africa",
    "governance risk and compliance Nigeria",
    "GRC conference Lagos",
    "enterprise risk management Africa",
    "board risk oversight",
    "AI governance Africa",
    "digital trust Africa",
    "compliance conference Nigeria",
    "Africa GRC Executive Webinar Series",
  ],
} as const;

export const EVENT = {
  name: "Africa GRC Summit 1.0 (2026)",
  startDate: "2026-10-21T08:00:00+01:00",
  endDate: "2026-10-22T17:00:00+01:00",
  description:
    "The 1st Annual Africa GRC Summit: two days of executive sessions on intelligent, integrated and insight-driven governance, risk and compliance — convening boards, C-suite, regulators and risk practitioners across Africa.",
  attendanceMode: "OfflineEventAttendanceMode",
  status: "EventScheduled",
  venue: {
    name: "Sheraton Lagos Hotel",
    locality: "Ikeja",
    region: "Lagos",
    country: "NG",
  },
  keynote: {
    name: "Michael Rasmussen",
    jobTitle: "The GRC Pioneer",
  },
  offers: [
    { name: "Conference Pass", price: "899" },
    { name: "Full Summit Pass", price: "1699" },
    { name: "Industry Pass", price: "1899" },
  ],
  currency: "USD",
} as const;

/** Stable node ids so nodes can reference each other instead of duplicating objects. */
export const NODE_ID = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  event: `${SITE_URL}/#event`,
  series: `${SITE_URL}/#series`,
  person: `${SITE_URL}/#person`,
} as const;

const absolute = (pathOrUrl: string) =>
  pathOrUrl.startsWith("http") ? pathOrUrl : `${SITE_URL}${pathOrUrl}`;

export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": NODE_ID.organization,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: absolute(SITE.logo),
      caption: `${SITE.name} logo`,
    },
    image: absolute(SITE.ogImage),
    description: SITE.description,
    sameAs: [...SITE.sameAs],
    founder: {
      "@type": "Person",
      "@id": NODE_ID.person,
      name: SITE.foundedBy.name,
      honorificSuffix: SITE.foundedBy.honorificSuffix,
      jobTitle: SITE.foundedBy.jobTitle,
    },
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": NODE_ID.website,
    url: SITE_URL,
    name: SITE.name,
    inLanguage: SITE.language,
    publisher: { "@id": NODE_ID.organization },
  };
}

export function seriesNode() {
  return {
    "@type": "EventSeries",
    "@id": NODE_ID.series,
    name: SITE.name,
    url: SITE_URL,
    description:
      "Africa GRC Summit is an annual executive forum on governance, risk and compliance in Africa, convening directors, C-suite executives, regulators and risk practitioners.",
    organizer: { "@id": NODE_ID.organization },
    subEvent: { "@id": NODE_ID.event },
  };
}

export function eventNode() {
  return {
    "@type": ["Event", "BusinessEvent"],
    "@id": NODE_ID.event,
    name: EVENT.name,
    url: `${SITE_URL}/`,
    description: EVENT.description,
    startDate: EVENT.startDate,
    endDate: EVENT.endDate,
    eventStatus: `https://schema.org/${EVENT.status}`,
    eventAttendanceMode: `https://schema.org/${EVENT.attendanceMode}`,
    image: [absolute(SITE.ogImage), absolute(SITE.logo)],
    isAccessibleForFree: false,
    location: {
      "@type": "Place",
      name: EVENT.venue.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: EVENT.venue.locality,
        addressRegion: EVENT.venue.region,
        addressCountry: EVENT.venue.country,
      },
    },
    performer: {
      "@type": "Person",
      name: EVENT.keynote.name,
      jobTitle: EVENT.keynote.jobTitle,
    },
    organizer: { "@id": NODE_ID.organization },
    superEvent: { "@id": NODE_ID.series },
    offers: EVENT.offers.map((pass) => ({
      "@type": "Offer",
      name: pass.name,
      price: pass.price,
      priceCurrency: EVENT.currency,
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/register`,
      category: "Conference admission",
    })),
  };
}

export function webPageNode(args: {
  path: string;
  name: string;
  description: string;
  mainEntityId?: string;
  datePublished?: string;
}) {
  return {
    "@type": "WebPage",
    "@id": `${absolute(args.path)}#webpage`,
    url: absolute(args.path),
    name: args.name,
    description: args.description,
    isPartOf: { "@id": NODE_ID.website },
    about: { "@id": NODE_ID.organization },
    inLanguage: SITE.language,
    ...(args.datePublished ? { datePublished: args.datePublished } : {}),
    ...(args.mainEntityId ? { mainEntity: { "@id": args.mainEntityId } } : {}),
  };
}

export function breadcrumbNode(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function videoNode(args: {
  name: string;
  description: string;
  youtubeId: string;
  uploadDate: string;
  durationMinutes: number;
  thumbnail: string;
  pagePath: string;
}) {
  return {
    "@type": "VideoObject",
    name: args.name,
    description: args.description,
    thumbnailUrl: [absolute(args.thumbnail)],
    uploadDate: args.uploadDate,
    duration: `PT${args.durationMinutes}M`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${args.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${args.youtubeId}`,
    url: absolute(args.pagePath),
    publisher: { "@id": NODE_ID.organization },
    // `creator` was documented for VideoObject in Google's 2026-09-24 changelog.
    creator: { "@id": NODE_ID.organization },
  };
}

/** Wraps nodes in a single @graph document — one script tag per page, not five. */
export function graph(nodes: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

/** Renders a JSON-LD graph as exactly one script tag. */
export function serializeJsonLd(data: object) {
  // "<" escaped so no string value can terminate the script element early.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
