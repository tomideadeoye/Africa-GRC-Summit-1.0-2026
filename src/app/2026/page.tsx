import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer/Footer";
import JsonLd from "@/components/seo/JsonLd";
import {
  EVENT,
  NODE_ID,
  SITE,
  SITE_URL,
  graph,
  eventNode,
  webPageNode,
  breadcrumbNode,
} from "@/lib/seo";

export const metadata: Metadata = {
  // Short: the layout template appends "| Africa GRC Summit".
  title: "Summit 1.0 (2026)",
  description:
    "What happened at Africa GRC Summit 1.0: 21–22 October 2026 at the Sheraton Lagos Hotel, Ikeja, Lagos — two days on intelligent, integrated and insight-driven governance, risk and compliance.",
  alternates: { canonical: "/2026" },
  openGraph: {
    type: "article",
    url: `${SITE_URL}/2026`,
    title: "Africa GRC Summit 1.0 (2026)",
    description:
      "21–22 October 2026, Sheraton Lagos Hotel — the 1st Africa GRC Summit, in one page.",
  },
};

/**
 * The leaf URL for one edition.
 *
 * Google's event guidelines want one unique URL per event; a homepage that re-marks itself up
 * every year cannot honestly do that. This page also exists for the other half of discovery:
 * whole sentences a model can quote ("took place on 21–22 October 2026 at …"), which is what
 * AI answer engines lift. Structured data must match visible text — every value in the JSON-LD
 * below is stated in the copy on this page.
 */
export default function Summit2026Page() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageNode({
            path: "/2026",
            name: "Africa GRC Summit 1.0 (2026)",
            description: EVENT.description,
            mainEntityId: NODE_ID.event,
            datePublished: EVENT.startDate,
          }),
          eventNode(),
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Africa GRC Summit 1.0 (2026)", path: "/2026" },
          ]),
        ])}
      />

      <main className="bg-mesh-network min-h-screen">
        <section className="bg-[var(--brand-navy)] pt-32 pb-20">
          <div className="container mx-auto px-8">
            <nav
              aria-label="Breadcrumb"
              className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40"
            >
              <Link href="/" className="hover:text-[var(--brand-gold)]">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white/60">Summit 1.0 (2026)</span>
            </nav>

            <p className="mt-8 text-[10px] font-black uppercase tracking-[0.35em] text-[var(--brand-gold)]">
              21–22 October 2026 · Lagos, Nigeria
            </p>
            <h1 className="mt-5 max-w-4xl text-4xl md:text-6xl font-black leading-[1.05] text-white">
              Africa GRC Summit 1.0 (2026)
            </h1>
            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/70">
              Africa GRC Summit 1.0 took place on 21–22 October 2026 at the{" "}
              {EVENT.venue.name} in {EVENT.venue.locality}, {EVENT.venue.region}, Nigeria. The
              summit is the first annual edition of the Africa GRC Summit, organised by{" "}
              {SITE.legalName} and convened by {SITE.foundedBy.name},{" "}
              {SITE.foundedBy.honorificSuffix}.
            </p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="container mx-auto px-8">
            <div className="max-w-4xl">
              <h2 className="text-2xl font-black text-[var(--brand-navy)]">What the summit was for</h2>
              <p className="mt-4 text-lg leading-relaxed text-black/70">{EVENT.description}</p>

              <div className="mt-12 grid gap-8 sm:grid-cols-3">
                {[
                  { value: "2", label: "Days" },
                  { value: "20+", label: "Sessions" },
                  { value: "15+", label: "Countries represented" },
                ].map((stat) => (
                  <div key={stat.label} className="border-l-4 border-[var(--brand-gold)] pl-5">
                    <p className="text-4xl font-black text-[var(--brand-navy)]">{stat.value}</p>
                    <p className="mt-1 text-xs font-black uppercase tracking-[0.2em] text-black/45">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <h2 className="mt-16 text-2xl font-black text-[var(--brand-navy)]">The two days</h2>
              <ol className="mt-6 space-y-6">
                <li className="border-l-4 border-[var(--brand-gold)] pl-5">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-black/45">
                    Day one · 21 October 2026
                  </p>
                  <p className="mt-2 text-xl font-black text-[var(--brand-navy)]">
                    Intelligent and Integrated Enterprise Architecture
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-black/65">
                    Executive arrival and opening remarks, the summit chair address by the MD/CEO of
                    FirstBank of Nigeria, and the global leadership keynote by{" "}
                    {EVENT.keynote.name} — {EVENT.keynote.jobTitle} — on governing intelligence,
                    AI accountability and board oversight in financial systems.
                  </p>
                </li>
                <li className="border-l-4 border-[var(--brand-gold)] pl-5">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-black/45">
                    Day two · 22 October 2026
                  </p>
                  <p className="mt-2 text-xl font-black text-[var(--brand-navy)]">
                    Insight-Driven Leadership and Strategic Resilience
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-black/65">
                    A global intelligence briefing, an executive decision simulation and a systemic
                    resilience exchange — closing on how risk intelligence becomes better business
                    decisions.
                  </p>
                </li>
              </ol>

              <h2 className="mt-16 text-2xl font-black text-[var(--brand-navy)]">
                Who it convened
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-black/70">
                Boards and C-suite executives, chief risk officers, heads of compliance and internal
                audit, regulators and supervisors, and the technology partners building the systems
                they govern. Platinum sponsor: FirstBank.
              </p>

              <div className="mt-14 flex flex-wrap gap-4">
                <Link
                  href="/webinars"
                  className="inline-flex items-center gap-2 rounded-sm bg-[var(--brand-navy)] px-7 py-4 text-[11px] font-black uppercase tracking-[0.22em] text-white hover:bg-[var(--brand-blue)]"
                >
                  Watch the webinar series <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-sm border border-[var(--brand-navy)]/20 px-7 py-4 text-[11px] font-black uppercase tracking-[0.22em] text-[var(--brand-navy)] hover:border-[var(--brand-navy)]/50"
                >
                  Register interest <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
