// Topic page: GCCs in India. Gathers the checked "key questions" answers from
// the GCC mini-series episodes into one page that answers topic searches
// (Google and AI search), not just guest-name searches. Content lives in
// lib/topics.ts; answer text comes from data/episode-meta.json.
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import { getTopic, resolveSection, episodeUrl } from "@/lib/topics";

const SITE_URL = "https://tidpodcast.in";
const ACCENT = "#F5C518";
const BG = "#0B0B0B";
const SURFACE = "#141414";
const TEXT = "#F4F1EA";
const MUTED = "#8A867E";
const MONO = "var(--font-mono), monospace";

const topic = getTopic("gcc-india")!;
const url = `${SITE_URL}/topics/${topic.slug}`;

export const metadata: Metadata = {
  title: topic.seoTitle,
  description: topic.description,
  alternates: { canonical: url },
  openGraph: {
    type: "article",
    title: `${topic.seoTitle} | TID Podcast`,
    description: topic.description,
    url,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: topic.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${topic.seoTitle} | TID Podcast`,
    description: topic.description,
    images: ["/og-image.jpg"],
  },
};

function ts(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${m}:${String(s).padStart(2, "0")}`;
}

export default function GccTopicPage() {
  const sections = topic.sections.map((s) => ({ ...s, qas: resolveSection(topic, s) }));
  const allQas = sections.flatMap((s) => s.qas);

  // One graph: the article, its FAQ (each answer credited to the guest, so a
  // quoting AI tool keeps the attribution) and the episodes it draws on.
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: topic.title,
        description: topic.description,
        url,
        dateModified: topic.updated,
        inLanguage: "en-IN",
        about: { "@type": "Thing", name: "Global capability centre (GCC)", alternateName: ["GCC", "Global Capability Center", "Global In-house Centre"] },
        author: { "@type": "Person", name: "Abhay Tandon", url: "https://www.linkedin.com/in/abhaytandon/" },
        publisher: { "@type": "Organization", name: "TID Podcast", url: SITE_URL },
        isPartOf: { "@type": "PodcastSeries", name: "The Innovators and Disruptors Podcast", url: SITE_URL },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: allQas.map((x) => ({
          "@type": "Question",
          name: x.q,
          acceptedAnswer: { "@type": "Answer", text: `${x.a} (${x.ep.guest}, on TID Podcast)`, url: `${SITE_URL}${x.epUrl}` },
        })),
      },
      {
        "@type": "ItemList",
        name: "TID Podcast GCC mini-series episodes",
        itemListElement: topic.episodes.map((e, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "PodcastEpisode", name: e.title, url: `${SITE_URL}${episodeUrl(e)}`, datePublished: e.publishedAt },
        })),
      },
    ],
  };

  return (
    <div style={{ background: BG, color: TEXT, minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <NavBar />

      <div style={{ padding: "24px 24px 0", maxWidth: 860, margin: "0 auto", display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link href="/" style={{ fontFamily: MONO, fontSize: 12, color: MUTED, textDecoration: "none", letterSpacing: 0.8 }}>HOME</Link>
        <span style={{ color: MUTED, fontSize: 12 }}>/</span>
        <span style={{ fontFamily: MONO, fontSize: 12, color: ACCENT, letterSpacing: 0.8 }}>GCCs IN INDIA</span>
      </div>

      <main style={{ padding: "36px 24px 100px", maxWidth: 860, margin: "0 auto" }}>
        <p style={{ fontFamily: MONO, fontSize: 11, color: ACCENT, letterSpacing: 1.4, margin: "0 0 14px" }}>TID PODCAST · GCC MINI-SERIES</p>
        <h1 style={{ fontFamily: "var(--font-display), system-ui", fontWeight: 800, fontSize: "clamp(28px, 4.5vw, 46px)", letterSpacing: -1.2, lineHeight: 1.08, margin: "0 0 22px" }}>
          {topic.title}
        </h1>
        {topic.intro.map((p, i) => (
          <p key={i} style={{ fontSize: 16.5, lineHeight: 1.7, color: TEXT, opacity: 0.9, margin: "0 0 14px", maxWidth: "68ch" }}>{p}</p>
        ))}
        <p style={{ fontFamily: MONO, fontSize: 11, color: MUTED, letterSpacing: 0.6, margin: "18px 0 32px" }}>
          {allQas.length} ANSWERS · {topic.episodes.length} EPISODES · UPDATED {new Date(topic.updated).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }).toUpperCase()}
        </p>

        <nav aria-label="On this page" style={{ padding: "18px 22px", borderRadius: 14, background: SURFACE, border: `1px solid ${ACCENT}22`, marginBottom: 48 }}>
          <p style={{ fontFamily: MONO, fontSize: 10, color: ACCENT, letterSpacing: 1.4, margin: "0 0 10px" }}>ON THIS PAGE</p>
          <ol style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6 }}>
            {sections.map((s) => (
              <li key={s.id} style={{ fontSize: 14.5 }}>
                <a href={`#${s.id}`} style={{ color: TEXT, textDecoration: "none" }}>{s.heading}</a>
              </li>
            ))}
          </ol>
        </nav>

        {sections.map((s) => (
          <section key={s.id} id={s.id} style={{ marginBottom: 52, scrollMarginTop: 90 }}>
            <h2 style={{ fontFamily: "var(--font-display), system-ui", fontSize: "clamp(21px, 3vw, 27px)", fontWeight: 700, letterSpacing: -0.5, lineHeight: 1.2, margin: "0 0 22px", paddingBottom: 12, borderBottom: `1px solid ${ACCENT}33` }}>
              {s.heading}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
              {s.qas.map((x, i) => (
                <article key={i}>
                  <h3 style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.4, margin: "0 0 8px" }}>{x.q}</h3>
                  <p style={{ fontSize: 15, color: TEXT, opacity: 0.82, lineHeight: 1.72, margin: "0 0 8px", maxWidth: "70ch" }}>{x.a}</p>
                  <p style={{ fontFamily: MONO, fontSize: 11.5, color: MUTED, letterSpacing: 0.3, margin: 0, display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <span>— {x.ep.guest}</span>
                    <Link href={x.epUrl} style={{ color: ACCENT, textDecoration: "none" }}>Episode page →</Link>
                    {x.t !== undefined && (
                      <a href={`https://www.youtube.com/watch?v=${x.ep.videoId}&t=${x.t}s`} target="_blank" rel="noopener noreferrer" style={{ color: ACCENT, textDecoration: "none" }}>
                        ▶ Watch at {ts(x.t)}
                      </a>
                    )}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section aria-label="Episodes" style={{ marginTop: 20 }}>
          <h2 style={{ fontFamily: "var(--font-display), system-ui", fontSize: "clamp(21px, 3vw, 27px)", fontWeight: 700, letterSpacing: -0.5, margin: "0 0 20px" }}>
            Watch the full conversations
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 18 }}>
            {topic.episodes.map((e) => (
              <Link key={e.videoId} href={episodeUrl(e)} style={{ textDecoration: "none", color: TEXT, background: SURFACE, borderRadius: 14, overflow: "hidden", border: `1px solid ${ACCENT}18`, display: "flex", flexDirection: "column" }}>
                <div style={{ position: "relative", aspectRatio: "16/9" }}>
                  <Image src={`https://img.youtube.com/vi/${e.videoId}/hqdefault.jpg`} alt={e.title} fill sizes="(max-width: 600px) 100vw, 280px" style={{ objectFit: "cover" }} />
                </div>
                <div style={{ padding: "14px 16px 16px" }}>
                  <p style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.35, margin: "0 0 6px" }}>{e.title}</p>
                  <p style={{ fontFamily: MONO, fontSize: 11, color: MUTED, margin: 0 }}>{e.short}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
