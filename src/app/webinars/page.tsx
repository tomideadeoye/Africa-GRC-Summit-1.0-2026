import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { formatEpisodeDate, webinars } from "@/data/webinars";
import { SITE_URL, graph, breadcrumbNode, organizationNode } from "@/lib/seo";

export const metadata: Metadata = {
  title: "GRC Webinars",
  description:
    "Every episode of the Africa GRC Executive Webinar Series, recorded: governance, risk and compliance in practice, walked through by the practitioners who run it across Africa.",
  alternates: { canonical: "/webinars" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/webinars`,
    title: "GRC Webinars",
    description:
      "Recordings from the Africa GRC Executive Webinar Series: governance, risk and compliance in practice across Africa.",
  },
};

export default function WebinarsIndex() {
  const episodes = [...webinars].sort((a, b) => b.episode - a.episode);

  return (
    <>
      <JsonLd
        data={graph([
          organizationNode(),
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Webinars", path: "/webinars" },
          ]),
        ])}
      />
      <main className="bg-mesh-network min-h-screen">
        {/* hero band */}
        <section className="bg-[var(--brand-navy)] pt-32 pb-20">
          <div className="container mx-auto px-8">
            <div className="max-w-3xl">
              <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[var(--brand-gold)]">
                Africa GRC Executive Webinar Series
              </p>
              <h1 className="mt-5 text-4xl md:text-6xl font-black leading-[1.05] text-white">
                Webinars
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-white/70 max-w-2xl">
                Every session, recorded. One operational scenario at a time, walked through by the
                practitioners who run it — governance, risk, compliance and the technology holding
                it together.
              </p>
            </div>
          </div>
        </section>

        {/* episode list */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-8">
            <div className="grid gap-10 md:grid-cols-2 max-w-6xl">
              {episodes.map((ep) => (
                <Link
                  key={ep.slug}
                  href={`/webinars/${ep.slug}`}
                  className="group flex flex-col overflow-hidden rounded-sm border border-black/5 bg-white shadow-[0_18px_50px_-30px_rgba(3,26,54,0.55)] transition-all hover:shadow-[0_28px_70px_-30px_rgba(3,26,54,0.65)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--brand-navy)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ep.cover}
                      alt={`Episode ${ep.episode} — ${ep.title}`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    {ep.youtubeId ? (
                      <span className="absolute right-5 top-5 rounded-sm bg-[var(--brand-gold)] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.22em] text-[var(--brand-navy)]">
                        Watch
                      </span>
                    ) : (
                      <span className="absolute right-5 top-5 rounded-sm bg-white/90 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.22em] text-[var(--brand-navy)]">
                        Recording soon
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[var(--brand-blue)]">
                      {formatEpisodeDate(ep.date)} · {ep.durationMinutes} min
                    </p>
                    <h2 className="mt-3 text-2xl font-black leading-snug text-[var(--brand-navy)]">
                      {ep.title}
                    </h2>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-black/60">
                      {ep.summary}
                    </p>
                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-black/45">
                      {ep.speakers.map((s) => s.name).join(" · ")}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.22em] text-[var(--brand-navy)]">
                      Open episode
                      <span aria-hidden className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
