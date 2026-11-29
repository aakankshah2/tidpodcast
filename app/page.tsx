import Image from "next/image";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import NewsletterSection from "@/components/NewsletterSection";
import { getChannelStats, fmt } from "@/lib/youtube";
import { getAllEpisodes } from "@/lib/episodes";

const ACCENT = "#F5C518";
const BG = "#0B0B0B";
const SURFACE = "#141414";
const TEXT = "#F4F1EA";
const MUTED = "#8A867E";

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abhaytandon/", path: "M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.22 8h4.56v14H.22V8zm7.4 0h4.37v1.92h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 7v8.44h-4.56v-7.48c0-1.78-.03-4.07-2.48-4.07-2.48 0-2.86 1.94-2.86 3.94V22H7.62V8z" },
  { label: "YouTube", href: "https://www.youtube.com/@TheInnovatorsandDisruptorsPodc", path: "M23.5 6.2c-.27-1.02-1.07-1.83-2.09-2.1C19.55 3.6 12 3.6 12 3.6s-7.55 0-9.41.5C1.57 4.37.77 5.18.5 6.2 0 8.07 0 12 0 12s0 3.93.5 5.8c.27 1.02 1.07 1.83 2.09 2.1 1.86.5 9.41.5 9.41.5s7.55 0 9.41-.5c1.02-.27 1.82-1.08 2.09-2.1.5-1.87.5-5.8.5-5.8s0-3.93-.5-5.8zM9.6 15.6V8.4l6.24 3.6-6.24 3.6z" },
  { label: "Instagram", href: "https://www.instagram.com/theinnovatorsanddisruptors/", path: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.31-1.46.72-2.13 1.38C1.35 2.68.94 3.35.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13.67.66 1.34 1.07 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.31 1.46-.72 2.13-1.38.66-.67 1.07-1.34 1.38-2.13.3-.76.5-1.64.56-2.91C23.99 15.67 24 15.26 24 12s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.31-.79-.72-1.46-1.38-2.13C21.32 1.35 20.65.94 19.86.63 19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 105.84 12 6.16 6.16 0 0012 5.84zm0 10.16A4 4 0 1116 12a4 4 0 01-4 4zm6.41-11.85a1.44 1.44 0 11-1.44-1.44 1.44 1.44 0 011.44 1.44z" },
  { label: "Spotify", href: "https://open.spotify.com/show/19fdhWlhtNnRn3HuAzEKAO", path: "M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-.998.24-2.741-1.678-6.181-2.058-10.141-1.14-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.239.999h.019zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" },
  { label: "Apple Podcasts", href: "https://podcasts.apple.com/gb/podcast/the-innovators-and-disruptors-podcast/id1798971388", path: "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 4.065a4.678 4.678 0 110 9.356 4.678 4.678 0 010-9.356zm0 1.25a3.428 3.428 0 100 6.856 3.428 3.428 0 000-6.856zm0 1.61a1.818 1.818 0 110 3.636 1.818 1.818 0 010-3.636zm-5.768 8.516c.2-.33.55-.52.92-.52h9.696c.37 0 .72.19.92.52l.59.978C16.714 18.1 14.45 19.2 12 19.2c-2.45 0-4.714-1.1-6.358-2.78l.59-.979z" },
];

const GUESTS = [
  { name: "Paroma Chatterjee", role: "CEO, Revolut India", initials: "PC", slug: "paroma-chatterjee-revolut-india", videoId: "RXVysfTfLTU" },
  { name: "Amish Tripathi & Mukul Deora", role: "Founders, The Age of Bhaarat", initials: "AT", slug: "amish-tripathi-mukul-deora-indian-mythology-gaming", videoId: "9xX6zGVmi-I" },
  { name: "Howard Dawber", role: "Deputy Mayor, London", initials: "HD", slug: null, videoId: "ohz9qVsZKvc" },
  { name: "Pankaj Rai", role: "CDO, Aditya Birla Group", initials: "PR", slug: null, videoId: "eDHxchzMRAY" },
];

const LIVE_SERIES = [
  {
    title: "Season 2",
    description: "Weekly long-form conversations with India's top founders, CEOs, and corporate innovators — from FinTech and mythological gaming to aviation and digital commerce. Unscripted, 60–90 minutes.",
    href: "https://www.youtube.com/watch?v=42ExkWGLLhM&list=PLzz8OqkiSLALxl70gl4KImCriufD9yIaB",
    videoId: "42ExkWGLLhM",
    tag: "WRAPPED",
  },
  {
    title: "GCC Mini Series",
    description: "Deep dives into India's Global Capability Centre ecosystem and what it means for the future.",
    href: "https://www.youtube.com/watch?v=nWt7xr4yK8I&list=PLzz8OqkiSLAJk7FAG4Ec30FNpUbLxCti7",
    videoId: "nWt7xr4yK8I",
    tag: "MINI SERIES",
  },
  {
    title: "Founders Corner",
    description: "Unfiltered stories from India's most bold and ambitious founders.",
    href: "https://www.youtube.com/watch?v=jstfeUM53WA&list=PLzz8OqkiSLAJVMXwwA-xc-rYfz14DtW1H",
    videoId: "jstfeUM53WA",
    tag: "MINI SERIES",
  },
];

const TOP_EPISODES = [
  {
    videoId: "6boCRQzRLKo",
    title: "Stories to Systems — Reimagining Cinema, Business & Impact",
    guest: "S2 EP13 · ft. Richa Chadha",
  },
  {
    videoId: "KGhzluwzY40",
    title: "Decoding New Age Aviation in India with Akasa",
    guest: "S2 EP12 · ft. Belson Coutinho",
  },
  {
    videoId: "TMTcFqtu1fw",
    title: "Karnataka's Billion Dollar Playbook",
    guest: "ft. Sanjeev Gupta",
  },
];

const FAQS = [
  {
    q: "What is TID Podcast?",
    a: "TID Podcast — short for The Innovators and Disruptors Podcast — is India's leading long-form podcast on innovation and entrepreneurship. Hosted by Abhay Tandon, it features unscripted long-form conversations with India's top founders, CEOs, and corporate innovation leaders across two seasons and the GCC and Founders Corner mini-series.",
  },
  {
    q: "Who hosts TID Podcast?",
    a: "Abhay Tandon hosts TID Podcast. He is the founder of TID Collective, a global corporate-innovation leader, TEDx 2025 speaker, Forbes Technology Council member, and angel investor in 30+ early-stage startups. He has represented India at the G20 Summit.",
  },
  {
    q: "Where can I listen to TID Podcast?",
    a: "TID Podcast is free on YouTube, Spotify, and Apple Podcasts. The YouTube channel @TheInnovatorsandDisruptorsPodc hosts the full video catalogue.",
  },
  {
    q: "How often are new episodes released?",
    a: "Season 2 has wrapped — its finale with Group Captain Shubhanshu Shukla is now live. Two mini-series continue: the GCC Mini Series on India's Global Capability Centre ecosystem, and Founders Corner with India's most ambitious early-stage founders.",
  },
  {
    q: "What topics does TID Podcast cover?",
    a: "TID Podcast covers innovation, disruption, and entrepreneurship across India — spanning FinTech, deep tech, AI, aviation, retail, FMCG, gaming, mobility, spirituality for leaders, and India's Global Capability Centre (GCC) ecosystem.",
  },
  {
    q: "How long are TID Podcast episodes?",
    a: "Episodes typically run 60 to 90 minutes. They are unscripted long-form conversations with no edits or filler — built for listeners who want depth, not headlines.",
  },
  {
    q: "How can brands, creators or job-seekers work with TID Podcast?",
    a: "Head to The Green Room at tidpodcast.in/green-room, or email abhay@tidventures.com. Brands can partner to reach India's founders, CXOs and builders; freelancers (editors, designers, writers) and future teammates are welcome to reach out too.",
  },
  {
    q: "What is TID Collective?",
    a: "TID Collective is the broader innovation ecosystem founded by Abhay Tandon. It comprises three verticals: TID Podcast (media), TID Consulting (corporate-innovation advisory, 50+ deep-tech engagements), and TID Ventures (angel investments in 30+ early-stage startups).",
  },
  {
    q: "Who has been featured on TID Podcast?",
    a: "Recent guests include astronaut Group Captain Shubhanshu Shukla, Vijay Subramaniam (Founder & Group CEO, Collective Artists Network), Richa Chadha (actor and producer), Belson Coutinho (Co-Founder & COO, Akasa Air) and Paroma Chatterjee (CEO, Revolut India). The GCC Mini Series has featured leaders from Okta, Carrier, Kenvue and 7-Eleven, and Founders Corner recently hosted Anshul Khandelwal of Cent Health.",
  },
];

const TIMELINE = [
  { year: "Early career", title: "Startups & Consulting", body: "Cut his teeth across early-stage startups, venture capital and management consulting." },
  { year: "2015–2019", title: "Innovation, scaled", body: "Led innovation programs across Retail, FMCG and Mobility — driving 50+ deep-tech projects in NanoTech, Drones, Haptics, AR/VR/XR and Quantum Computing." },
  { year: "2021", title: "Top 10 Innovation Leaders", body: "Recognized as one of India's Top 10 Corporate Innovation Leaders. Becomes Charter Member at TiE and Forbes Technology Council member." },
  { year: "2023", title: "Live Commerce for TVS", body: "Implements innovative live-commerce for TVS Motor Company. Begins angel investing across emerging-tech startups." },
  { year: "2024", title: "Gold at India Digital Summit", body: "Wins IAMAI Gold Award for Innovation in e-Commerce. Launches the Innovators and Disruptors Podcast." },
  { year: "2025", title: "TEDx & G20 Stage", body: "Delivers TEDx talk 'From Observation to Breakthroughs'. Represents India at the G20 Summit on India's innovation potential." },
  { year: "Today", title: "Founder, TID Collective", body: "Runs TID Podcast, TID Consulting and TID Ventures (30+ portfolio companies). Upcoming author on Corporate Innovation." },
];

export default async function HomePage() {
  const channelStats = await getChannelStats();
  const episodes = getAllEpisodes();
  const episodeCount = channelStats?.videoCount ?? episodes.length;

  return (
    <div style={{ background: BG, color: TEXT, minHeight: "100vh" }}>
      <NavBar />

      {/* ── Hero ── */}
      <section id="top" className="section-px" style={{ padding: "32px 32px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{
            position: "relative", borderRadius: 20, overflow: "hidden",
            background: "radial-gradient(120% 100% at 75% 50%, #2A1F0E 0%, #120D06 35%, #050505 70%)",
            border: `1px solid ${ACCENT}22`,
            minHeight: 300,
            display: "grid", gridTemplateColumns: "1.05fr 1fr",
          }} className="hero-grid">
            {/* LEFT: copy */}
            <div className="hero-copy" style={{ position: "relative", padding: "20px 48px 20px 52px", display: "flex", flexDirection: "column", justifyContent: "center", zIndex: 2 }}>
              {/* Yellow rule + tagline */}
              <div style={{ display: "flex", gap: 18, alignItems: "stretch", marginBottom: 14 }}>
                <div style={{ width: 4, background: ACCENT, borderRadius: 2 }} />
                <div>
                  <div style={{ fontFamily: "var(--font-display), system-ui", fontWeight: 700, fontSize: 22, letterSpacing: 0.5, color: ACCENT, lineHeight: 1.1 }}>
                    IDEAS THAT BUILD INDIA
                  </div>
                  <div style={{ fontFamily: "var(--font-display), system-ui", fontWeight: 500, fontSize: 16, letterSpacing: 1, color: "rgba(244,241,234,0.85)", lineHeight: 1.2, marginTop: 8 }}>
                    IMPACT THAT SHAPES THE WORLD
                  </div>
                </div>
              </div>

              {/* Wordmark */}
              <div className="hero-wordmark" style={{ fontFamily: "var(--font-display), system-ui", fontWeight: 800, fontSize: "clamp(34px, 3.3vw, 46px)", lineHeight: 0.94, letterSpacing: -1.2, color: TEXT, textTransform: "uppercase", marginTop: 4 }}>
                The Innovators and{" "}<br />Disruptors Podcast
              </div>

              {/* What is TID Podcast — answer-format subtitle */}
              <p style={{ fontSize: 15, lineHeight: 1.55, color: "rgba(244,241,234,0.68)", maxWidth: 540, margin: "12px 0 0" }}>
                India&apos;s leading long-form podcast on innovation and entrepreneurship. Weekly conversations with top founders, CEOs, and corporate innovators — free on YouTube, Spotify, and Apple Podcasts.
              </p>

              {/* Hosted by + socials */}
              <div className="hero-host" style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 16 }}>
                <div>
                  <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, letterSpacing: 1.4, color: MUTED }}>HOSTED BY</div>
                  <div style={{ fontFamily: "var(--font-display), system-ui", fontWeight: 600, fontSize: 22, marginTop: 4, letterSpacing: -0.4 }}>Abhay Tandon</div>
                </div>
                <div className="hero-host-divider" style={{ width: 1, height: 36, background: "rgba(244,241,234,0.18)" }} />
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {SOCIALS.map((s) => (
                    <a key={s.label} href={s.href} aria-label={`Abhay on ${s.label}`} target="_blank" rel="noopener noreferrer"
                      style={{ width: 40, height: 40, borderRadius: 10, display: "grid", placeItems: "center", background: "rgba(244,241,234,0.04)", border: `1px solid ${ACCENT}33`, color: TEXT, textDecoration: "none" }}>
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d={s.path} /></svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: photo + badge */}
            <div className="hero-image-panel" style={{ position: "relative", overflow: "hidden" }}>
              <Image
                src="/abhay-hero.jpg"
                alt="Abhay Tandon, host of The Innovators and Disruptors Podcast"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="hero-image"
                style={{ objectFit: "cover" }}
                priority
              />
              {/* Left fade */}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0.4) 12%, rgba(5,5,5,0.0) 32%, rgba(5,5,5,0.0) 70%, rgba(5,5,5,0.4) 100%)" }} />
              {/* Bottom fade */}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.55) 100%)" }} />

              {/* New Episode card */}
              <div className="hero-badge-stack" style={{ position: "absolute", top: 36, right: 36, zIndex: 3, display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-end" }}>
                <div style={{ background: ACCENT, color: BG, padding: "10px 18px", borderRadius: 8, fontFamily: "var(--font-display), system-ui", fontWeight: 700, fontSize: 18, letterSpacing: -0.3, boxShadow: `0 12px 32px -12px ${ACCENT}80` }}>
                  New Episode
                </div>
                <div style={{ background: "rgba(11,11,11,0.7)", color: TEXT, border: `1px solid ${ACCENT}55`, backdropFilter: "blur(10px)", padding: "8px 16px", borderRadius: 8, fontFamily: "var(--font-display), system-ui", fontWeight: 500, fontSize: 14, letterSpacing: 0.2 }}>
                  Every week
                </div>
              </div>

              {/* Live pulse pill — latest episode */}
              <a href={`https://www.youtube.com/watch?v=${LIVE_SERIES[0].videoId}`} target="_blank" rel="noopener noreferrer" className="hero-live-pill" style={{ position: "absolute", bottom: 28, right: 32, zIndex: 3, display: "inline-flex", alignItems: "center", gap: 10, padding: "10px 16px", borderRadius: 14, background: "rgba(11,11,11,0.78)", border: `1px solid ${ACCENT}44`, backdropFilter: "blur(10px)", maxWidth: 380, textDecoration: "none" }}>
                <span style={{ width: 8, height: 8, borderRadius: 99, background: ACCENT, boxShadow: `0 0 12px ${ACCENT}`, animation: "pulse 1.6s ease-in-out infinite", flexShrink: 0 }} />
                <div style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.1, minWidth: 0 }}>
                  <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 10, letterSpacing: 1.4, color: ACCENT, fontWeight: 600 }}>S2 FINALE — OUT NOW</span>
                  <span style={{ fontFamily: "var(--font-display), system-ui", fontWeight: 600, fontSize: 13, color: TEXT, letterSpacing: -0.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    The 41 Year Wait ft. Gp Capt Shubhanshu Shukla
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* KPI strip — inside hero section so it lands in first scroll */}
          <div className="kpi-grid" style={{
            display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0,
            padding: "28px 36px", borderRadius: 18,
            background: "linear-gradient(180deg, #161310 0%, #0E0E0D 100%)",
            border: `1px solid ${ACCENT}1F`, marginTop: 16,
          }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
              <div style={{ fontFamily: "var(--font-display), system-ui", fontSize: 52, fontWeight: 700, letterSpacing: -2.5, color: ACCENT, lineHeight: 1 }}>
                {channelStats && !channelStats.hiddenSubscriberCount ? `${fmt(channelStats.subscriberCount)}+` : "195K+"}
              </div>
              <div style={{ fontSize: 13, color: MUTED, fontFamily: "var(--font-mono), monospace", letterSpacing: 0.8 }}>LISTENERS</div>
            </div>
            <div className="kpi-divider" style={{ display: "flex", alignItems: "baseline", gap: 18, paddingLeft: 36, borderLeft: `1px solid ${ACCENT}1F` }}>
              <div style={{ fontFamily: "var(--font-display), system-ui", fontSize: 52, fontWeight: 700, letterSpacing: -2.5, color: ACCENT, lineHeight: 1 }}>
                {"80K+"}
              </div>
              <div style={{ fontSize: 13, color: MUTED, fontFamily: "var(--font-mono), monospace", letterSpacing: 0.8 }}>INSTAGRAM</div>
            </div>
            <div className="kpi-divider" style={{ display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 36, borderLeft: `1px solid ${ACCENT}1F`, gap: 8 }}>
              <div style={{ fontSize: 11, color: MUTED, fontFamily: "var(--font-mono), monospace", letterSpacing: 1.2, marginBottom: 2 }}>3 ACTIVE SERIES</div>
              {LIVE_SERIES.map((s) => (
                <a key={s.title} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
                  <span style={{ width: 6, height: 6, borderRadius: 99, background: ACCENT, flexShrink: 0 }} />
                  <span style={{ fontFamily: "var(--font-display), system-ui", fontWeight: 600, fontSize: 15, letterSpacing: -0.3, color: TEXT }}>{s.title}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats + Currently Live + Stellar Episodes ── */}
      <section id="episodes" className="section-px" style={{ padding: "12px 32px 100px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>

          {/* Currently Live series */}
          <div style={{ marginBottom: 72 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 32, height: 3, background: ACCENT, borderRadius: 3 }} />
                <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, color: ACCENT, letterSpacing: 1.6, fontWeight: 600 }}>CURRENTLY LIVE</span>
              </div>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 7, height: 7, borderRadius: 99, background: ACCENT, animation: "pulse 1.6s ease-in-out infinite" }} />
                <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, color: MUTED, letterSpacing: 0.8 }}>3 ACTIVE SERIES</span>
              </span>
            </div>

            {/* Season 2 */}
            <div style={{ marginBottom: 32, padding: "28px 32px 32px", borderRadius: 18, border: `1px solid ${ACCENT}22`, background: SURFACE }}>
              <div className="season2-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginBottom: 24, alignItems: "center" }}>
                {/* Left: text */}
                <div>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                    <span style={{ width: 7, height: 7, borderRadius: 99, background: ACCENT, animation: "pulse 1.6s ease-in-out infinite" }} />
                    <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 10, color: ACCENT, letterSpacing: 1.6, fontWeight: 700 }}>SEASON 2 WRAPPED</span>
                  </div>
                  <h2 style={{ fontFamily: "var(--font-display), system-ui", fontWeight: 700, fontSize: 28, letterSpacing: -0.8, lineHeight: 1.1, margin: "0 0 8px" }}>Season 2</h2>
                  <p style={{ fontSize: 14, color: MUTED, margin: "0 0 18px", lineHeight: 1.6 }}>{LIVE_SERIES[0].description}</p>
                  <a href={LIVE_SERIES[0].href} target="_blank" rel="noopener noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 18px", borderRadius: 999, border: `1px solid ${ACCENT}44`, color: ACCENT, fontFamily: "var(--font-mono), monospace", fontSize: 11, letterSpacing: 0.8, textDecoration: "none" }}>
                    Full playlist ↗
                  </a>
                </div>
                {/* Right: thumbnail */}
                <a href={LIVE_SERIES[0].href} target="_blank" rel="noopener noreferrer" style={{ display: "block", textDecoration: "none" }}>
                  <div style={{ position: "relative", aspectRatio: "16/9", borderRadius: 12, overflow: "hidden", background: "#1a1208" }}>
                    <Image
                      src={`https://img.youtube.com/vi/${LIVE_SERIES[0].videoId}/maxresdefault.jpg`}
                      alt="Season 2 finale"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectFit: "cover" }}
                    />
                    <span style={{ position: "absolute", top: 12, left: 12, display: "inline-flex", alignItems: "center", gap: 7, padding: "6px 12px", borderRadius: 999, background: "rgba(0,0,0,0.75)", border: `1px solid ${ACCENT}66`, fontFamily: "var(--font-mono), monospace", fontSize: 10, color: ACCENT, letterSpacing: 1.4, fontWeight: 700 }}>
                      <span style={{ width: 6, height: 6, borderRadius: 99, background: ACCENT, animation: "pulse 1.6s ease-in-out infinite" }} />
                      SEASON FINALE · NOW LIVE
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* GCC + Founders Corner */}
            <div className="series-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
              {[LIVE_SERIES[1], LIVE_SERIES[2]].map((s) => (
                <div key={s.title} style={{ padding: "28px 28px 28px", borderRadius: 18, border: `1px solid ${ACCENT}18`, background: SURFACE, display: "flex", flexDirection: "column", gap: 20 }}>
                  <div>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
                      <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 10, color: ACCENT, letterSpacing: 1.4, fontWeight: 700 }}>{s.tag}</span>
                    </div>
                    <h3 style={{ fontFamily: "var(--font-display), system-ui", fontSize: 22, fontWeight: 700, letterSpacing: -0.5, margin: "0 0 8px", lineHeight: 1.15 }}>{s.title}</h3>
                    <p style={{ fontSize: 13.5, color: MUTED, margin: 0, lineHeight: 1.6 }}>{s.description}</p>
                  </div>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" style={{ display: "block", textDecoration: "none", flexShrink: 0 }}>
                    <div style={{ position: "relative", aspectRatio: "16/9", borderRadius: 10, overflow: "hidden", background: "#1a1208" }}>
                      <Image
                        src={`https://img.youtube.com/vi/${s.videoId}/hqdefault.jpg`}
                        alt={s.title}
                        fill
                        sizes="50vw"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  </a>
                  <a href={s.href} target="_blank" rel="noopener noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: 6, color: ACCENT, fontFamily: "var(--font-mono), monospace", fontSize: 11, letterSpacing: 0.8, textDecoration: "none" }}>
                    Watch playlist ↗
                  </a>
                  {s.title === "GCC Mini Series" && (
                    <Link href="/topics/gcc-india"
                      style={{ display: "inline-flex", alignItems: "center", gap: 6, color: TEXT, fontFamily: "var(--font-mono), monospace", fontSize: 11, letterSpacing: 0.8, textDecoration: "none", marginTop: -8 }}>
                      Read: GCCs in India, explained →
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Top Trending Episodes header + CTA */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 32, height: 3, background: ACCENT, borderRadius: 3 }} />
              <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, color: ACCENT, letterSpacing: 1.6, fontWeight: 600 }}>TOP TRENDING EPISODES</span>
            </div>
            <a
              href="https://www.youtube.com/@TheInnovatorsandDisruptorsPodc"
              target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "9px 18px", borderRadius: 999, border: `1px solid ${ACCENT}44`, color: ACCENT, textDecoration: "none", fontFamily: "var(--font-mono), monospace", fontSize: 12, letterSpacing: 0.8 }}>
              View full channel ↗
            </a>
          </div>

          <div className="trending-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {TOP_EPISODES.map((ep, i) => (
              <a
                key={ep.videoId}
                href={`https://www.youtube.com/watch?v=${ep.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit", display: "flex", flexDirection: "column", gap: 14 }}
              >
                <div style={{ position: "relative", aspectRatio: "16/9", borderRadius: 14, overflow: "hidden", background: "#1a1208", border: `1px solid ${ACCENT}22` }}>
                  <Image
                    src={`https://img.youtube.com/vi/${ep.videoId}/hqdefault.jpg`}
                    alt={ep.title}
                    fill
                    sizes="33vw"
                    style={{ objectFit: "cover" }}
                  />
                  <div style={{ position: "absolute", top: 12, left: 12, width: 32, height: 32, borderRadius: 8, background: i === 0 ? ACCENT : "rgba(11,11,11,0.88)", border: i === 0 ? "none" : `1px solid ${ACCENT}55`, display: "grid", placeItems: "center", fontFamily: "var(--font-display), system-ui", fontWeight: 800, fontSize: 15, color: i === 0 ? BG : ACCENT }}>
                    {i + 1}
                  </div>
                </div>
                <div>
                  <h3 style={{ fontFamily: "var(--font-display), system-ui", fontSize: 15, fontWeight: 600, letterSpacing: -0.3, margin: "0 0 5px", lineHeight: 1.35 }}>{ep.title}</h3>
                  <p style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, color: MUTED, margin: 0, letterSpacing: 0.4 }}>{ep.guest}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Guests ── */}
      <section id="guests" className="section-px" style={{ padding: "100px 32px", background: SURFACE }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 32, marginBottom: 56, flexWrap: "wrap" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-mono), monospace", fontSize: 11, color: ACCENT, letterSpacing: 1.4, marginBottom: 16 }}>
                <span style={{ width: 14, height: 2, background: ACCENT }} />
                FEATURED GUESTS
              </div>
              <h2 style={{ fontFamily: "var(--font-display), system-ui", fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 700, letterSpacing: -2, lineHeight: 1, margin: 0, maxWidth: 720 }}>
                Founders, operators, investors.{" "}
                <span style={{ fontStyle: "italic", color: ACCENT, fontWeight: 600 }}>Always unfiltered.</span>
              </h2>
            </div>
            <a href="/guests" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: ACCENT, color: BG, textDecoration: "none", padding: "14px 22px", borderRadius: 999, fontWeight: 600, fontSize: 14, whiteSpace: "nowrap" }}>
              See full guest list <span>→</span>
            </a>
          </div>
          <div className="guests-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            {GUESTS.map((g) => (
              <div key={g.name} style={{ borderRadius: 14, background: "#0F0F0E", border: "1px solid rgba(244,241,234,0.06)", overflow: "hidden", position: "relative" }}>
                {/* Thumbnail or initials avatar */}
                {g.videoId ? (
                  <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden" }}>
                    {/* Thumbnail — links to internal episode page if slug exists, else YouTube */}
                    {g.slug ? (
                      <Link href={`/episodes/${g.slug}`} style={{ display: "block", position: "absolute", inset: 0 }}>
                        <Image src={`https://img.youtube.com/vi/${g.videoId}/hqdefault.jpg`} alt={g.name} fill sizes="33vw" style={{ objectFit: "cover" }} />
                      </Link>
                    ) : (
                      <a href={`https://www.youtube.com/watch?v=${g.videoId}`} target="_blank" rel="noopener noreferrer" style={{ display: "block", position: "absolute", inset: 0 }}>
                        <Image src={`https://img.youtube.com/vi/${g.videoId}/hqdefault.jpg`} alt={g.name} fill sizes="33vw" style={{ objectFit: "cover" }} />
                      </a>
                    )}
                    {/* YouTube play button — always opens YouTube */}
                    <a href={`https://www.youtube.com/watch?v=${g.videoId}`} target="_blank" rel="noopener noreferrer"
                      style={{ position: "absolute", top: 10, right: 10, width: 32, height: 32, borderRadius: 8, background: ACCENT, display: "grid", placeItems: "center", textDecoration: "none", zIndex: 1 }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="#0B0B0B"><path d="M23.5 6.2c-.27-1.02-1.07-1.83-2.09-2.1C19.55 3.6 12 3.6 12 3.6s-7.55 0-9.41.5C1.57 4.37.77 5.18.5 6.2 0 8.07 0 12 0 12s0 3.93.5 5.8c.27 1.02 1.07 1.83 2.09 2.1 1.86.5 9.41.5 9.41.5s7.55 0 9.41-.5c1.02-.27 1.82-1.08 2.09-2.1.5-1.87.5-5.8.5-5.8s0-3.93-.5-5.8zM9.6 15.6V8.4l6.24 3.6-6.24 3.6z"/></svg>
                    </a>
                  </div>
                ) : (
                  <div style={{ aspectRatio: "16/9", display: "grid", placeItems: "center", background: "#161410", borderBottom: "1px solid rgba(244,241,234,0.04)" }}>
                    <div style={{ width: 64, height: 64, borderRadius: 99, background: BG, border: `1px solid ${ACCENT}33`, display: "grid", placeItems: "center", fontFamily: "var(--font-display), system-ui", fontWeight: 700, fontSize: 22, color: ACCENT }}>
                      {g.initials}
                    </div>
                  </div>
                )}
                {/* Name + role */}
                <div style={{ padding: "14px 16px 18px" }}>
                  <h4 style={{ fontFamily: "var(--font-display), system-ui", fontSize: 15, fontWeight: 600, letterSpacing: -0.3, margin: "0 0 4px", lineHeight: 1.25 }}>{g.name}</h4>
                  <p style={{ color: MUTED, fontSize: 12, margin: 0, lineHeight: 1.4 }}>{g.role}</p>
                  {!g.videoId && (
                    <span style={{ display: "inline-block", marginTop: 10, fontFamily: "var(--font-mono), monospace", fontSize: 9, color: ACCENT, letterSpacing: 1.2, border: `1px solid ${ACCENT}33`, padding: "3px 8px", borderRadius: 4 }}>UPCOMING</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TID Collective ── */}
      <section id="collective" className="section-px" style={{ padding: "120px 32px", background: BG }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-mono), monospace", fontSize: 11, color: ACCENT, letterSpacing: 1.4, marginBottom: 18 }}>
              <span style={{ width: 14, height: 2, background: ACCENT }} />
              WHAT IS TID COLLECTIVE
              <span style={{ width: 14, height: 2, background: ACCENT }} />
            </div>
            <h2 style={{ fontFamily: "var(--font-display), system-ui", fontSize: "clamp(36px, 4.8vw, 64px)", fontWeight: 700, letterSpacing: -2, lineHeight: 1, margin: 0 }}>
              TID Collective is India&apos;s innovation ecosystem — media,{" "}
              <span style={{ fontStyle: "italic", color: ACCENT, fontWeight: 600 }}>strategy & investing</span> in one roof.
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.6, color: MUTED, marginTop: 22, maxWidth: 720, marginLeft: "auto", marginRight: "auto" }}>
              Three verticals, one mission: TID Podcast (weekly long-form conversations), TID Consulting (50+ deep-tech engagements), and TID Ventures (30+ portfolio companies) — all built around India&apos;s innovation ecosystem.
            </p>
          </div>
          <div className="collective-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
            {[
              { num: "01", title: "TID Podcast", tagline: "Innovators, leaders, and creators — Building in India.", meta: `${channelStats && !channelStats.hiddenSubscriberCount ? `${fmt(channelStats.subscriberCount)}+` : "195K+"} subscribers · Weekly drops`, img: "/tid-podcast.jpg" },
              { num: "02", title: "TID Consulting", tagline: "Partnering with corporates and startups to unlock growth.", meta: "50+ deep-tech engagements", img: "/tid-consulting.jpg" },
              { num: "03", title: "TID Ventures", tagline: "Investing in bold founders and emerging-tech startups.", meta: "30+ portfolio companies", img: "/tid-ventures.jpg" },
            ].map((p) => (
              <div key={p.title} style={{ padding: 32, borderRadius: 18, background: "#0F0F0E", border: "1px solid rgba(244,241,234,0.06)", display: "flex", flexDirection: "column", gap: 18 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, color: ACCENT, letterSpacing: 1.2 }}>{p.num} / 03</span>
                </div>
                <div style={{ height: 200, borderRadius: 12, overflow: "hidden", border: `1px solid ${ACCENT}22`, position: "relative" }}>
                  <Image src={p.img} alt={p.title} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: "cover" }} />
                </div>
                <div>
                  <h3 style={{ fontFamily: "var(--font-display), system-ui", fontSize: 26, fontWeight: 700, letterSpacing: -0.8, margin: 0 }}>{p.title}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.5, color: TEXT, opacity: 0.85, margin: "10px 0 0" }}>{p.tagline}</p>
                </div>
                <div style={{ marginTop: "auto", paddingTop: 18, borderTop: `1px solid ${ACCENT}1F`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, color: MUTED, letterSpacing: 0.6 }}>{p.meta}</span>
                  <span style={{ width: 32, height: 32, borderRadius: 99, display: "grid", placeItems: "center", border: `1px solid ${ACCENT}33`, color: ACCENT, fontSize: 14 }}>↗</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="section-px" style={{ padding: "120px 32px", background: SURFACE, position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 64, alignItems: "center" }}>
            {/* Photo */}
            <div className="about-photo" style={{ position: "relative" }}>
              <div style={{ borderRadius: 20, overflow: "hidden", border: `1px solid ${ACCENT}22`, aspectRatio: "4/5", background: BG, position: "relative" }}>
                <Image src="/abhay.jpg" alt="Abhay Tandon" fill sizes="35vw" style={{ objectFit: "cover", objectPosition: "center 25%" }} />
              </div>
              <div style={{ position: "absolute", bottom: -24, right: -24, background: ACCENT, color: BG, padding: "16px 22px", borderRadius: 14, fontFamily: "var(--font-display), system-ui", fontWeight: 700, fontSize: 14, letterSpacing: 0.4, boxShadow: `0 20px 50px -20px ${ACCENT}80` }}>
                <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 1, marginBottom: 4 }}>HOST · FOUNDER</div>
                ABHAY TANDON
              </div>
            </div>

            {/* Copy */}
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-mono), monospace", fontSize: 11, color: ACCENT, letterSpacing: 1.4, marginBottom: 18 }}>
                <span style={{ width: 14, height: 2, background: ACCENT }} />
                WHO IS ABHAY TANDON
              </div>
              <h2 style={{ fontFamily: "var(--font-display), system-ui", fontSize: "clamp(36px, 4.6vw, 56px)", fontWeight: 700, letterSpacing: -2, lineHeight: 1, margin: 0 }}>
                India&apos;s leading voice on corporate innovation — host, advisor, investor.
              </h2>
              <p style={{ fontSize: 17, lineHeight: 1.6, color: MUTED, marginTop: 24, maxWidth: 580 }}>
                Abhay Tandon is a global corporate-innovation leader and the founder of <span style={{ color: TEXT }}>TID Collective</span> — a podcast, advisory and investment platform. He&apos;s led innovation across retail, FMCG and mobility, executed 50+ deep-tech projects across NanoTech, Drones, Haptics, AR/VR/XR and Quantum Computing, and angel-invested in 30+ early-stage startups.
              </p>
              <p style={{ fontSize: 17, lineHeight: 1.6, color: MUTED, marginTop: 14, maxWidth: 580 }}>
                He has represented India at the G20 Summit, delivered a TEDx in 2025, and is an upcoming author on Corporate Innovation.
              </p>

              {/* Stats grid */}
              <div className="about-stats" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginTop: 36 }}>
                {[
                  { k: channelStats && !channelStats.hiddenSubscriberCount ? `${fmt(channelStats.subscriberCount)}+` : "195K+", v: "YouTube subscribers" },
                  { k: "30+", v: "Startup investments" },
                  { k: "50+", v: "Deep-tech projects" },
                  { k: "G20", v: "Summit speaker" },
                ].map((s) => (
                  <div key={s.v} style={{ padding: "18px 16px", border: `1px solid ${ACCENT}1F`, borderRadius: 12, background: "#0F0F0E" }}>
                    <div style={{ fontFamily: "var(--font-display), system-ui", fontSize: 26, fontWeight: 700, letterSpacing: -1, color: ACCENT }}>{s.k}</div>
                    <div style={{ fontSize: 11, color: MUTED, fontFamily: "var(--font-mono), monospace", letterSpacing: 0.6, marginTop: 6, lineHeight: 1.3 }}>{s.v.toUpperCase()}</div>
                  </div>
                ))}
              </div>

              {/* Credentials */}
              <div className="credentials-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 32 }}>
                {[
                  "Founder & GP, TID Collective",
                  "Global Head of Innovation",
                  "TEDx 2025 — From Observation to Breakthroughs",
                  "Trailblazer Award · Karnataka Ecosystem",
                  "Top 10 Corporate Innovation Leaders, India 2021",
                  "Forbes Technology Council · Charter Member, TiE",
                  "Super-Mentor — NITI Aayog AIM iCREST",
                  "Contributing Author — Times of India, Forbes",
                ].map((c) => (
                  <div key={c} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13.5, color: TEXT, opacity: 0.85, lineHeight: 1.4 }}>
                    <span style={{ width: 6, height: 6, borderRadius: 99, background: ACCENT, marginTop: 7, flexShrink: 0 }} />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div style={{ marginTop: 100 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-mono), monospace", fontSize: 11, color: ACCENT, letterSpacing: 1.4, marginBottom: 18 }}>
              <span style={{ width: 14, height: 2, background: ACCENT }} />
              THE JOURNEY
            </div>
            <h3 style={{ fontFamily: "var(--font-display), system-ui", fontSize: 40, fontWeight: 700, letterSpacing: -1.5, lineHeight: 1.05, margin: "0 0 56px", maxWidth: 760 }}>
              From operator, to investor, to <span style={{ fontStyle: "italic", color: ACCENT }}>storyteller</span>.
            </h3>
            <div style={{ position: "relative", paddingLeft: 32 }}>
              <div style={{ position: "absolute", left: 7, top: 6, bottom: 6, width: 2, background: `linear-gradient(180deg, ${ACCENT} 0%, ${ACCENT}33 80%, transparent 100%)` }} />
              {TIMELINE.map((t, i) => (
                <div key={i} className="timeline-row" style={{ position: "relative", paddingBottom: 36, display: "grid", gridTemplateColumns: "180px 1fr", gap: 32 }}>
                  <div style={{ position: "absolute", left: -32, top: 4, width: 16, height: 16, borderRadius: 99, background: BG, border: `2px solid ${ACCENT}`, boxShadow: i === TIMELINE.length - 1 ? `0 0 0 6px ${ACCENT}33` : "none" }} />
                  <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, letterSpacing: 1.2, color: ACCENT, paddingTop: 4 }}>{t.year.toUpperCase()}</div>
                  <div>
                    <h4 style={{ fontFamily: "var(--font-display), system-ui", fontSize: 22, fontWeight: 600, letterSpacing: -0.5, margin: 0, lineHeight: 1.2 }}>{t.title}</h4>
                    <p style={{ color: MUTED, fontSize: 14.5, lineHeight: 1.55, margin: "8px 0 0", maxWidth: 640 }}>{t.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="section-px" style={{ padding: "100px 32px", background: BG }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: FAQS.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }),
          }}
        />
        <div style={{ maxWidth: 920, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-mono), monospace", fontSize: 11, color: ACCENT, letterSpacing: 1.4, marginBottom: 18 }}>
            <span style={{ width: 14, height: 2, background: ACCENT }} />
            FREQUENTLY ASKED
          </div>
          <h2 style={{ fontFamily: "var(--font-display), system-ui", fontSize: "clamp(36px, 4.6vw, 56px)", fontWeight: 700, letterSpacing: -2, lineHeight: 1, margin: "0 0 56px" }}>
            Common questions, <span style={{ fontStyle: "italic", color: ACCENT }}>direct answers</span>.
          </h2>
          <div>
            {FAQS.map((f, i) => (
              <div
                key={f.q}
                style={{
                  padding: "28px 0",
                  borderTop: i === 0 ? `1px solid ${ACCENT}22` : "none",
                  borderBottom: `1px solid ${ACCENT}22`,
                }}
              >
                <h3 style={{ fontFamily: "var(--font-display), system-ui", fontSize: 22, fontWeight: 600, letterSpacing: -0.5, lineHeight: 1.3, margin: "0 0 14px", color: TEXT }}>
                  {f.q}
                </h3>
                <p style={{ fontSize: 16, color: MUTED, lineHeight: 1.65, margin: 0, maxWidth: 760 }}>
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <NewsletterSection />

      {/* ── Footer ── */}
      <footer style={{ borderTop: "1px solid rgba(244,241,234,0.08)", padding: "56px 32px 40px" }}>
        <div className="footer-grid" style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: ACCENT, display: "grid", placeItems: "center", color: BG, fontFamily: "var(--font-display), system-ui", fontWeight: 800, fontSize: 14 }}>T</div>
              <span style={{ fontFamily: "var(--font-display), system-ui", fontWeight: 700, fontSize: 17, letterSpacing: -0.3 }}>TIDPodcast<span style={{ color: ACCENT }}>.in</span></span>
            </div>
            <p style={{ color: MUTED, fontSize: 13, lineHeight: 1.6, margin: 0, maxWidth: 320 }}>
              The Innovators and Disruptors Podcast — India&apos;s weekly long-form show on innovation and entrepreneurship, hosted by Abhay Tandon. Free on YouTube, Spotify, and Apple Podcasts.
            </p>
          </div>
          {[
            { h: "Listen", l: [["Spotify", "https://creators.spotify.com/pod/profile/abhay-tandon"], ["Apple Podcasts", "https://podcasts.apple.com/gb/podcast/the-innovators-and-disruptors-podcast/id1798971388"], ["YouTube", "https://www.youtube.com/@TheInnovatorsandDisruptorsPodc"]] },
            { h: "Explore", l: [["All episodes", "#episodes"], ["Guests", "/guests"], ["About Abhay", "#about"], ["FAQ", "#faq"], ["TID Collective", "/collective"], ["The Green Room", "/green-room"]] },
            { h: "Connect", l: [["LinkedIn", "https://www.linkedin.com/in/abhaytandon/"], ["Instagram", "https://www.instagram.com/theinnovatorsanddisruptors/"]] },
          ].map((c) => (
            <div key={c.h}>
              <h5 style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, letterSpacing: 1.4, color: ACCENT, margin: "0 0 16px" }}>{c.h.toUpperCase()}</h5>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {c.l.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} style={{ color: TEXT, textDecoration: "none", fontSize: 14, opacity: 0.78 }}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ maxWidth: 1280, margin: "56px auto 0", paddingTop: 24, borderTop: "1px solid rgba(244,241,234,0.06)", display: "flex", justifyContent: "space-between", color: MUTED, fontSize: 12, fontFamily: "var(--font-mono), monospace", letterSpacing: 0.6 }}>
          <span>© 2026 TIDPODCAST.IN</span>
          <span>RECORDED IN BENGALURU · MUMBAI</span>
        </div>
      </footer>
    </div>
  );
}
