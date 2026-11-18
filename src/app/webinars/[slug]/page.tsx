import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { formatEpisodeDate, getEpisode, webinars } from "@/data/webinars";
import { SITE, SITE_URL, graph, breadcrumbNode, videoNode, organizationNode } from "@/lib/seo";

type EpisodePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return webinars.map((episode) => ({ slug: episode.slug }));
}

export async function generateMetadata({ params }: EpisodePageProps): Promise<Metadata> {
  const { slug } = await params;
  const episode = getEpisode(slug);

  if (!episode) {
    return { title: "Episode not found", robots: { index: false, follow: false } };
  }

  const title = `Ep.${episode.episode} — ${episode.title}`;
  const path = `/webinars/${episode.slug}`;

  return {
    title,
    description: episode.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "video.other",
      url: `${SITE_URL}${path}`,
      title: `${title} | ${SITE.name}`,
      description: episode.summary,
      images: [{ url: episode.cover, alt: `${episode.title} — Africa GRC Executive Webinar Series` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE.name}`,
      description: episode.summary,
      images: [episode.cover],
    },
  };
}

export default async function EpisodePage({ params }: EpisodePageProps) {
  const { slug } = await params;
  const episode = getEpisode(slug);

  if (!episode) notFound();

  const path = `/webinars/${episode.slug}`;
  const speakers = episode.speakers;

  return (
    <>
      {episode.youtubeId ? (
        <JsonLd
          data={graph([
            organizationNode(),
            videoNode({
              name: `Africa GRC Executive Webinar Series — Ep.${episode.episode}: ${episode.title}`,
              description: episode.summary,
              youtubeId: episode.youtubeId,
              // uploadDate is the session date; the recording was published the same week.
              uploadDate: `${episode.date}T11:00:00+01:00`,
              durationMinutes: episode.durationMinutes,
              thumbnail: episode.cover,
              pagePath: path,
            }),
            breadcrumbNode([
              { name: "Home", path: "/" },
              { name: "Webinars", path: "/webinars" },
              { name: `Ep.${episode.episode} — ${episode.title}`, path },
            ]),
          ])}
        />
      ) : null}

      <main className="bg-mesh-network min-h-screen">
        <section className="bg-[var(--brand-navy)] pt-32 pb-16">
          <div className="container mx-auto px-8">
            <nav aria-label="Breadcrumb" className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">
              <Link href="/" className="hover:text-[var(--brand-gold)]">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/webinars" className="hover:text-[var(--brand-gold)]">
                Webinars
              </Link>
            </nav>

            <p className="mt-8 text-[10px] font-black uppercase tracking-[0.35em] text-[var(--brand-gold)]">
              Africa GRC Executive Webinar Series · Episode {episode.episode}
            </p>
            <h1 className="mt-5 max-w-4xl text-4xl md:text-6xl font-black leading-[1.05] text-white">
              {episode.title}
            </h1>
            <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-white/50">
              {formatEpisodeDate(episode.date)} · {episode.durationMinutes} min
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-8">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] max-w-6xl">
              <div>
                {episode.youtubeId ? (
                  <div className="relative aspect-video overflow-hidden rounded-sm bg-black shadow-[0_28px_70px_-40px_rgba(3,26,54,0.7)]">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${episode.youtubeId}`}
                      title={`Africa GRC Executive Webinar Series — Ep.${episode.episode}: ${episode.title}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-video overflow-hidden rounded-sm bg-[var(--brand-navy)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={episode.cover}
                      alt={`Episode ${episode.episode} — ${episode.title}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <h2 className="mt-10 text-2xl font-black text-[var(--brand-navy)]">What the session covers</h2>
                <p className="mt-4 text-lg leading-relaxed text-black/70">{episode.summary}</p>

                {episode.quotes?.length ? (
                  <>
                    <h2 className="mt-12 text-2xl font-black text-[var(--brand-navy)]">In their words</h2>
                    <ul className="mt-6 space-y-6">
                      {episode.quotes.map((quote) => (
                        <li
                          key={quote.text}
                          className="border-l-4 border-[var(--brand-gold)] pl-5 text-lg leading-relaxed text-black/75"
                        >
                          “{quote.text}”
                          <span className="mt-2 block text-xs font-black uppercase tracking-[0.2em] text-black/45">
                            {quote.speaker} · {quote.at}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </div>

              <aside>
                <h2 className="text-xs font-black uppercase tracking-[0.3em] text-black/45">On the panel</h2>
                <ul className="mt-6 space-y-5">
                  {speakers.map((speaker) => (
                    <li key={speaker.name} className="flex items-start gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={speaker.photo}
                        alt={speaker.name}
                        className="h-14 w-14 shrink-0 rounded-sm object-cover"
                      />
                      <div>
                        <p className="text-sm font-black text-[var(--brand-navy)]">{speaker.name}</p>
                        <p className="text-xs leading-relaxed text-black/55">
                          {speaker.role}, {speaker.org}
                        </p>
                        <p className="mt-1 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                          {speaker.part}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 border-t border-black/10 pt-8">
                  <p className="text-sm leading-relaxed text-black/60">
                    The series runs alongside the {SITE.name} — Africa&apos;s executive forum for
                    governance, risk and compliance.
                  </p>
                  <Link
                    href="/webinars"
                    className="mt-5 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.22em] text-[var(--brand-navy)] hover:text-[var(--brand-blue)]"
                  >
                    All episodes
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
