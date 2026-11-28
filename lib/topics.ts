// Topic pages: one page per subject that gathers the already-checked
// "key questions" answers from several episodes (data/episode-meta.json).
// AI search tools answer topic questions ("how do GCCs in India work?") by
// quoting pages that answer them directly; episode pages only win searches
// for a guest's name. Entries point at an episode's FAQ by index, so the
// answer text has one source and can't drift from the episode page.
// Never write new answer text here — add it to the episode's FAQ first,
// checked against the transcript.
import { getEpisodeMeta } from "@/lib/episodeMeta";
import { slugForVideo } from "@/lib/episodeSlugs";

export type TopicEpisode = {
  videoId: string;
  title: string; // episode title as on YouTube, minus the episode number
  guest: string; // who is speaking, with role
  short: string; // short attribution, e.g. "Lalit Ahuja, ANSR"
  publishedAt: string; // ISO date
};

type Ref = { v: string; i: number; q?: string };
type Section = { id: string; heading: string; refs: Ref[] };

export type Topic = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  intro: string[];
  updated: string;
  episodes: TopicEpisode[];
  sections: Section[];
};

const GCC_EPISODES: TopicEpisode[] = [
  { videoId: "Ugqz_Fuw7Uw", title: "The GCC Revolution of India", guest: "Lalit Ahuja, Founder & CEO, ANSR", short: "Lalit Ahuja, ANSR", publishedAt: "2025-11-13" },
  { videoId: "TMTcFqtu1fw", title: "Karnataka's Billion Dollar Playbook", guest: "Sanjeev Kumar Gupta, CEO, Karnataka Digital Economy Mission (KDEM)", short: "Sanjeev Kumar Gupta, KDEM", publishedAt: "2025-11-19" },
  { videoId: "aTK95ETRnxg", title: "From GCC to Global Growth Hub: The 7-Eleven Playbook", guest: "Malahar Pinelli, VP & Country Leader, 7-Eleven GSC (India)", short: "Malahar Pinelli, 7-Eleven", publishedAt: "2026-01-27" },
  { videoId: "mRzFo2O2hp4", title: "Everyday Care, Global Scale: Inside Kenvue GCC in India", guest: "Dr. Rajesh Puneyani, Kenvue India GCC", short: "Dr. Rajesh Puneyani, Kenvue", publishedAt: "2026-04-06" },
  { videoId: "nWt7xr4yK8I", title: "Digital Identity: Agents vs Humans", guest: "Dr. Rebecca Port, Chief People Officer, Okta", short: "Dr. Rebecca Port, Okta", publishedAt: "2026-06-02" },
  { videoId: "5y6zuB2KB-8", title: "Air Conditioning to AI: Inside Carrier's GCC Playbook Across India, China & Mexico", guest: "Kamal Sharma, Leader Global Connected Hubs, Carrier; with Subu Rao, Founder & CEO, Discover Dollar", short: "Kamal Sharma, Carrier", publishedAt: "2026-07-10" },
];

const GCC: Topic = {
  slug: "gcc-india",
  title: "GCCs in India, explained by the people who run them",
  seoTitle: "GCCs in India Explained: How Global Capability Centres Work",
  description:
    "What a GCC (global capability centre) is, how companies set one up in India, how GCCs prove their value, and how AI is changing them, answered by leaders from ANSR, Carrier, Kenvue, 7-Eleven, Okta and KDEM on TID Podcast.",
  intro: [
    "A GCC, or global capability centre, is an office a multinational company runs in another country with its own employees, doing work for the whole company: technology, data, products, finance and more. Older centres of this kind were called GICs (global in-house centres) and were mostly about cutting costs.",
    "On TID Podcast's GCC mini-series, host Abhay Tandon asks the people who build and run these centres how they really work. Below are their answers, grouped by question. Each one names who said it and links to the exact moment in the episode.",
  ],
  updated: "2026-11-28",
  episodes: GCC_EPISODES,
  sections: [
    {
      id: "basics",
      heading: "What a GCC is, and how it has changed",
      refs: [
        { v: "Ugqz_Fuw7Uw", i: 0 },
        { v: "mRzFo2O2hp4", i: 1 },
        { v: "Ugqz_Fuw7Uw", i: 2 },
        { v: "Ugqz_Fuw7Uw", i: 1 },
        { v: "nWt7xr4yK8I", i: 4 },
      ],
    },
    {
      id: "setting-up",
      heading: "Setting up and running a GCC",
      refs: [
        { v: "aTK95ETRnxg", i: 1 },
        { v: "5y6zuB2KB-8", i: 0 },
        { v: "aTK95ETRnxg", i: 3 },
        { v: "5y6zuB2KB-8", i: 1 },
        { v: "mRzFo2O2hp4", i: 0 },
        { v: "aTK95ETRnxg", i: 0 },
        { v: "aTK95ETRnxg", i: 2 },
      ],
    },
    {
      id: "value",
      heading: "How a GCC proves its value",
      refs: [
        { v: "Ugqz_Fuw7Uw", i: 3 },
        { v: "5y6zuB2KB-8", i: 3 },
        { v: "mRzFo2O2hp4", i: 2 },
        { v: "5y6zuB2KB-8", i: 5 },
        { v: "aTK95ETRnxg", i: 4 },
      ],
    },
    {
      id: "ai",
      heading: "AI inside GCCs",
      refs: [
        { v: "5y6zuB2KB-8", i: 2 },
        { v: "mRzFo2O2hp4", i: 5 },
        { v: "nWt7xr4yK8I", i: 3 },
        { v: "nWt7xr4yK8I", i: 1 },
      ],
    },
    {
      id: "startups",
      heading: "How startups work with GCCs",
      refs: [
        { v: "mRzFo2O2hp4", i: 4 },
        { v: "5y6zuB2KB-8", i: 4 },
      ],
    },
    {
      id: "careers",
      heading: "Building a career in a GCC",
      refs: [{ v: "mRzFo2O2hp4", i: 3 }],
    },
    {
      id: "policy",
      heading: "Visas, government support and where GCCs set up",
      refs: [
        { v: "Ugqz_Fuw7Uw", i: 4 },
        { v: "TMTcFqtu1fw", i: 0 },
        { v: "TMTcFqtu1fw", i: 1 },
        { v: "TMTcFqtu1fw", i: 2 },
      ],
    },
  ],
};

const TOPICS: Record<string, Topic> = { [GCC.slug]: GCC };

export function getTopic(slug: string): Topic | null {
  return TOPICS[slug] ?? null;
}

export function allTopicSlugs(): string[] {
  return Object.keys(TOPICS);
}

// Which topic an episode belongs to, so its page can link back.
export function topicForVideo(videoId: string): Topic | null {
  return Object.values(TOPICS).find((t) => t.episodes.some((e) => e.videoId === videoId)) ?? null;
}

export type ResolvedQA = { q: string; a: string; t?: number; ep: TopicEpisode; epUrl: string };

// Turns a section's refs into the actual question/answer text. Throws at
// build time if an index no longer exists, rather than shipping a gap.
export function resolveSection(topic: Topic, s: Section): ResolvedQA[] {
  return s.refs.map((r) => {
    const f = getEpisodeMeta(r.v)?.faq?.[r.i];
    const ep = topic.episodes.find((e) => e.videoId === r.v);
    if (!f || !ep) throw new Error(`topic ${topic.slug}: missing FAQ ${r.v}#${r.i}`);
    return { q: r.q ?? f.q, a: f.a, t: f.t, ep, epUrl: episodeUrl(ep) };
  });
}

export function episodeUrl(ep: TopicEpisode): string {
  return `/episodes/${slugForVideo(ep.videoId, ep.title)}`;
}
