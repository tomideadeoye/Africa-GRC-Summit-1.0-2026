/**
 * Webinar episodes — the single source of truth for /webinars.
 *
 * Adding Episode 3 = one object here + one asset folder in public/webinars/. No new page.
 * The recording lives on YouTube; `youtubeId` is the unlisted/public video id and the page
 * embeds it through youtube-nocookie. A private/removed video leaves the page standing.
 */

export type EpisodeSpeaker = {
  name: string;
  role: string;
  org: string;
  part: "Host & Convener" | "Moderator" | "Presenter" | "Speaker";
  photo: string;
};

export type EpisodeQuote = {
  text: string;
  speaker: string;
  at: string;
  image: string;
};

export type WebinarEpisode = {
  slug: string;
  episode: number;
  title: string;
  summary: string;
  date: string; // ISO date
  durationMinutes: number;
  youtubeId?: string;
  cover: string;
  speakers: EpisodeSpeaker[];
  quotes?: EpisodeQuote[];
};

export const webinars: WebinarEpisode[] = [
  {
    slug: "ep-2",
    episode: 2,
    title: "From Risk Registers to Real-Time Intelligence",
    summary:
      "A live demonstration of technology-enabled governance, risk and compliance — one operational scenario carried through five connected practices, from risk assessment and control monitoring to issue management and management reporting.",
    date: "2026-11-07",
    durationMinutes: 86,
    youtubeId: "jL-0z4sH8lc",
    cover: "/webinars/ep-2/cover.jpg",
    speakers: [
      {
        name: "Anifat Atanda",
        role: "Founder & Convenor",
        org: "Africa GRC",
        part: "Host & Convener",
        photo: "/webinars/people/anifat-atanda.jpg",
      },
      {
        name: "Diekolola Oye",
        role: "Head, Operational Risk Management",
        org: "Interswitch",
        part: "Moderator",
        photo: "/webinars/people/diekolola-oye.jpg",
      },
      {
        name: "Sailusha Parvathini",
        role: "Lead Business Analyst",
        org: "Surya FinTech",
        part: "Presenter",
        photo: "/webinars/people/sailusha-parvathini.jpg",
      },
    ],
    quotes: [
      {
        text: "GRC must move beyond documentation to actionable intelligence.",
        speaker: "Anifat Atanda",
        at: "01:22:11",
        image: "/webinars/ep-2/quotes/q1.jpg",
      },
      {
        text: "Technology alone does not create effective GRC.",
        speaker: "Diekolola Oye",
        at: "00:06:49",
        image: "/webinars/ep-2/quotes/q2.jpg",
      },
      {
        text: "If you have weak governance or poor risk culture, GRC will not do that for you.",
        speaker: "Diekolola Oye",
        at: "00:07:19",
        image: "/webinars/ep-2/quotes/q3.jpg",
      },
      {
        text: "Operational management should move beyond simply capturing risks and incidents to proactively identifying, controlling, and managing them.",
        speaker: "Sailusha Parvathini",
        at: "01:01:25",
        image: "/webinars/ep-2/quotes/q5.jpg",
      },
      {
        text: "The future of GRC is not just about managing risks, it is about transforming risk intelligence into better business decisions.",
        speaker: "Anifat Atanda",
        at: "01:24:47",
        image: "/webinars/ep-2/quotes/q6.jpg",
      },
    ],
  },
  {
    slug: "ep-1",
    episode: 1,
    title: "The Future of GRC in Africa",
    summary:
      "The opening session: how governance, risk and compliance moves from a compliance obligation to a strategic function — and what that demands of risk leaders across the continent.",
    date: "2026-08-29",
    durationMinutes: 78,
    youtubeId: "fFYzTwBuk-0",
    cover: "/webinars/ep-1/cover.jpg",
    speakers: [
      {
        name: "Anifat Atanda",
        role: "Founder & Convenor",
        org: "Africa GRC",
        part: "Host & Convener",
        photo: "/webinars/people/anifat-atanda.jpg",
      },
      {
        name: "Vanessa Obi",
        role: "Senior Associate",
        org: "Alliance Law Firm",
        part: "Moderator",
        photo: "/webinars/people/vanessa-obi.jpg",
      },
      {
        name: "Kenneth Amponsah",
        role: "Chief Risk Officer",
        org: "UBA Ghana",
        part: "Speaker",
        photo: "/webinars/people/kenneth-amponsah.jpg",
      },
      {
        name: "Ifedayo Osideinde",
        role: "Head, Information Security",
        org: "Onafriq",
        part: "Speaker",
        photo: "/webinars/people/ifedayo-oseinde.jpg",
      },
      {
        name: "Saffiatou S. Colley",
        role: "Head, Risk & Compliance",
        org: "Bloom Bank",
        part: "Speaker",
        photo: "/webinars/people/saffiatou-colley.jpg",
      },
    ],
  },
];

export const getEpisode = (slug: string) => webinars.find((w) => w.slug === slug);

export const formatEpisodeDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
