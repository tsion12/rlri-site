import Link from "next/link";
import { blogPostPath, stripHtml, type WpPostWithSource } from "@/lib/wp";
import { africaRoutes } from "@/lib/africa-routes";
import { EventWebinarStatus } from "@/components/africa/EventWebinarStatus";
import { HeroEventCta } from "@/components/africa/HeroEventCta";
import { au } from "./africa-ui";


type HeroEventHighlight = {
  title: string;
  excerpt: string;
  modified: string;
  eventDateISO?: string | null;
  eventEndISO?: string | null;
  registerHref?: string | null;
  joinHref?: string | null;
  link?: string;
  /** Event noun for labels ("webinar", "quiz"). */
  noun?: string;
};

type Props = {
  featuredPost?: WpPostWithSource | null;
  upcomingEvent?: HeroEventHighlight | null;
};

/** Decorative seasonal sparkles scattered across the hero background (aria-hidden, reduced-motion safe). */
const HERO_SPARKLES = [
  { top: "9%", left: "47%", size: 16, delay: "0s" },
  { top: "16%", left: "64%", size: 11, delay: "1.3s" },
  { top: "12%", left: "90%", size: 20, delay: "0.6s" },
  { top: "44%", left: "95%", size: 13, delay: "2.1s" },
  { top: "68%", left: "54%", size: 10, delay: "1.7s" },
  { top: "80%", left: "84%", size: 15, delay: "3s" },
  { top: "32%", left: "72%", size: 12, delay: "2.6s" },
  { top: "58%", left: "88%", size: 9, delay: "0.9s" },
] as const;

/** Slow-drifting snow / light particles for a festive hero (aria-hidden, reduced-motion safe). */
const HERO_FLAKES = [
  { left: "6%", size: 5, dur: "11s", delay: "0s", drift: "22px", opacity: 0.7 },
  { left: "15%", size: 3, dur: "14s", delay: "2.5s", drift: "-18px", opacity: 0.5 },
  { left: "24%", size: 6, dur: "9s", delay: "1.2s", drift: "28px", opacity: 0.8 },
  { left: "33%", size: 4, dur: "13s", delay: "4s", drift: "-14px", opacity: 0.6 },
  { left: "44%", size: 5, dur: "10s", delay: "0.6s", drift: "20px", opacity: 0.75 },
  { left: "54%", size: 3, dur: "15s", delay: "3.2s", drift: "-24px", opacity: 0.5 },
  { left: "63%", size: 6, dur: "8.5s", delay: "1.8s", drift: "16px", opacity: 0.85 },
  { left: "72%", size: 4, dur: "12s", delay: "5s", drift: "-20px", opacity: 0.6 },
  { left: "81%", size: 5, dur: "10.5s", delay: "2.1s", drift: "24px", opacity: 0.75 },
  { left: "90%", size: 3, dur: "13.5s", delay: "0.3s", drift: "-16px", opacity: 0.5 },
  { left: "96%", size: 4, dur: "9.5s", delay: "3.8s", drift: "18px", opacity: 0.7 },
] as const;

export function AfricaHero({ featuredPost, upcomingEvent }: Props) {
  /** Prioritize events in the hero spotlight when we have any event content. */
  const prioritizeEvent = Boolean(upcomingEvent);
  const featuredPostTitle = featuredPost ? stripHtml(featuredPost.title.rendered) : null;

  const featuredAnnouncementTitle = prioritizeEvent
    ? upcomingEvent?.title ?? "Upcoming webinar and event updates"
    : "Upcoming webinar and event updates";
  const featuredAnnouncementText = prioritizeEvent
    ? upcomingEvent?.excerpt
      ? trimText(upcomingEvent.excerpt, 185)
      : "Webinars and events are highlighted first in the hero so visitors can quickly find what is happening next."
    : "See the latest webinar announcements, registration links, and event details from the Africa Program.";
  const featuredAnnouncementMeta = prioritizeEvent
    ? upcomingEvent?.eventDateISO
      ? `Date and time · ${formatDate(upcomingEvent.eventDateISO)}`
      : upcomingEvent
        ? `Updated ${formatDate(upcomingEvent.modified)}`
        : "Live schedule"
    : "Live schedule";
  const featuredAnnouncementHref = prioritizeEvent ? upcomingEvent?.link ?? africaRoutes.events : africaRoutes.events;
  const bulletinTitle = prioritizeEvent
    ? featuredPostTitle ?? "Fresh research and commentary from the Africa journal"
    : featuredPostTitle ?? "Latest Insights";
  const bulletinText = prioritizeEvent
    ? featuredPost
      ? "Browse the newest article while keeping upcoming webinars and events front and center."
      : "No recent article is available right now. Visit the journal for the full archive."
    : featuredPost
      ? "A new post is live now. Open the latest article directly from the hero."
      : "Follow the newest research notes, commentary, and institute updates as they are published.";

  return (
    <section className={au.hero.section} aria-labelledby="africa-hero-heading">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[url('/assets/map.jpg')] bg-center bg-cover bg-no-repeat opacity-40 dark:opacity-48" />
        <div className="absolute inset-0 bg-linear-to-r from-black/62 via-black/52 to-black/38 dark:from-black/72 dark:via-black/62 dark:to-black/45" />
      </div>
      <div className={au.hero.overlay} aria-hidden />
      <div className={au.hero.texture} aria-hidden />
      {/* Drifting aurora wash — slow northern-lights glow */}
      <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden" aria-hidden>
        <div className="yir-aurora absolute -top-1/3 left-1/2 h-[120%] w-[90%] -translate-x-1/2 bg-[radial-gradient(ellipse_50%_40%_at_30%_40%,rgba(45,212,191,0.22),transparent_60%),radial-gradient(ellipse_45%_35%_at_70%_55%,rgba(16,185,129,0.18),transparent_60%)] blur-2xl" />
      </div>
      {/* Drifting snow / light particles */}
      <div className="pointer-events-none absolute inset-0 z-[5]" aria-hidden>
        {HERO_FLAKES.map((f, i) => (
          <span
            key={i}
            className="yir-flake absolute top-0 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.6)]"
            style={
              {
                left: f.left,
                width: f.size,
                height: f.size,
                "--yir-dur": f.dur,
                "--yir-delay": f.delay,
                "--yir-drift": f.drift,
                "--yir-flake-opacity": f.opacity,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      {/* Twinkling sparkles — shimmer through the background only (below z-10 content) */}
      <div className="pointer-events-none absolute inset-0 z-[5] hidden sm:block" aria-hidden>
        {HERO_SPARKLES.map((s, i) => (
          <svg
            key={i}
            className="yir-sparkle absolute text-teal-200 drop-shadow-[0_0_6px_rgba(45,212,191,0.55)]"
            style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDelay: s.delay }}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 0c.5 6 1.5 11 12 12-10.5 1-11.5 6-12 12-.5-6-1.5-11-12-12 10.5-1 11.5-6 12-12z" />
          </svg>
        ))}
      </div>
      <div className={`${au.hero.inner} relative z-10`}>
        <div className={au.hero.gridLayout}>
          <div className={au.hero.colCopy}>
            <p className={au.hero.eyebrow}>
              <span className="inline-block h-1.5 w-1.5 bg-emerald-700 dark:bg-emerald-500" />
              Africa Program
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-teal-400/50 bg-white/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-800 shadow-sm backdrop-blur-sm dark:border-teal-300/30 dark:bg-white/10 dark:text-teal-100">
              <svg viewBox="0 0 24 24" fill="currentColor" className="yir-sparkle h-3 w-3" aria-hidden>
                <path d="M12 0c.5 6 1.5 11 12 12-10.5 1-11.5 6-12 12-.5-6-1.5-11-12-12 10.5-1 11.5-6 12-12z" />
              </svg>
              Season&apos;s greetings · Wrapping up 2026
            </span>
            <h1 id="africa-hero-heading" className={au.hero.headline}>
              Advancing African-led solutions for sustainable futures
            </h1>
            <p className={au.hero.body}>
              The Real Life Research Institute – Africa Program accelerates actionable research and connects
              African knowledge, policy, and practice to deliver evidence-based solutions with global impact.
            </p>
            <div className={au.hero.statRow}>
              <span className={au.hero.statChip}>
                Research-driven
              </span>
              <span className={au.hero.statChip}>
                Policy-oriented
              </span>
              <span className={au.hero.statChip}>
                Implementation-focused
              </span>
            </div>
            <div className={au.hero.ctaRow}>
              <Link href={africaRoutes.programs} className={au.hero.primaryCta}>
                Explore programs
              </Link>
              <a
                href={africaRoutes.canadianProgram}
                className={au.hero.secondaryCta}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore our Canadian program
              </a>
            </div>
          </div>

          <aside className={au.hero.colAside} aria-label="Featured institute announcements">
            <article className="border border-zinc-300 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400">
                Featured announcement
              </p>
              <h2 className="mt-3 font-serif text-2xl leading-tight text-zinc-900 dark:text-zinc-100">
                {featuredAnnouncementTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {featuredAnnouncementText}
              </p>
              {prioritizeEvent && upcomingEvent?.eventDateISO && upcomingEvent.eventEndISO ? (
                <div className="mt-3">
                  <EventWebinarStatus
                    variant="card"
                    showTitle={false}
                    startISO={upcomingEvent.eventDateISO}
                    endISO={upcomingEvent.eventEndISO}
                    title={upcomingEvent.title}
                    registerHref={upcomingEvent.registerHref}
                    joinHref={upcomingEvent.joinHref}
                  />
                </div>
              ) : null}
              <div className="mt-3 border-t border-zinc-200 pt-3 text-xs font-medium uppercase tracking-[0.12em] text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
                {featuredAnnouncementMeta}
              </div>
              {prioritizeEvent && upcomingEvent?.eventDateISO && upcomingEvent.eventEndISO ? (
                <HeroEventCta
                  startISO={upcomingEvent.eventDateISO}
                  endISO={upcomingEvent.eventEndISO}
                  eventHref={featuredAnnouncementHref}
                  registerHref={upcomingEvent.registerHref}
                  joinHref={upcomingEvent.joinHref}
                  noun={upcomingEvent.noun}
                />
              ) : (
                <Link href={featuredAnnouncementHref} className="mt-3 inline-flex text-sm font-semibold text-emerald-800 hover:underline dark:text-emerald-300">
                  {prioritizeEvent ? "Register for event" : "Review event schedule"}
                </Link>
              )}
            </article>

            <article className="mt-4 border border-zinc-300 bg-zinc-50 p-5 dark:border-zinc-700 dark:bg-zinc-900/70">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-400">
                Research bulletin
              </p>
              <h3 className="mt-2 text-lg font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
                {bulletinTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {bulletinText}
              </p>
              <div className="mt-4 border-t border-zinc-200 pt-3 text-xs text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
                {featuredPost
                  ? `${formatDate(featuredPost.date)} · ${featuredPost.source === "africa" ? "Africa Program" : "Main Institute"}`
                  : "Live from the journal"}
              </div>
              <Link
                href={featuredPost ? blogPostPath(featuredPost) : "/blog"}
                className="mt-4 inline-flex text-sm font-semibold text-emerald-800 hover:underline dark:text-emerald-300"
              >
                Read latest publication
              </Link>
            </article>
          </aside>
        </div>
      </div>
    </section>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function trimText(text: string, limit: number) {
  return text.length > limit ? `${text.slice(0, limit - 1).trimEnd()}…` : text;
}

