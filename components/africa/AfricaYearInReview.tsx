"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { au } from "@/components/africa/africa-ui";

export type YearInReviewStat = {
  /** Final numeric value the tile counts up to. */
  value: number;
  /** Optional symbol rendered after the number (e.g. "+"). */
  suffix?: string;
  label: string;
  caption: string;
};

export type YearInReviewMilestone = {
  month: string;
  title: string;
  href: string;
};

type Props = {
  year: number;
  stats: YearInReviewStat[];
  milestones: YearInReviewMilestone[];
  ctaHref: string;
};

/** Decorative twinkling sparkles scattered behind the heading (aria-hidden). */
const SPARKLES = [
  { top: "12%", left: "6%", size: 18, delay: "0s" },
  { top: "68%", left: "11%", size: 12, delay: "1.1s" },
  { top: "22%", left: "88%", size: 22, delay: "0.5s" },
  { top: "74%", left: "80%", size: 14, delay: "1.8s" },
  { top: "44%", left: "94%", size: 10, delay: "2.4s" },
  { top: "8%", left: "52%", size: 11, delay: "3s" },
];

/** One-shot confetti pieces that burst when the section scrolls into view (aria-hidden). */
const CONFETTI = [
  { left: "8%", color: "bg-teal-400", w: 6, h: 10, x: "-30px", y: "320px", r: "480deg", dur: "2.9s", delay: "0s", round: false },
  { left: "16%", color: "bg-amber-300", w: 7, h: 7, x: "24px", y: "360px", r: "600deg", dur: "3.3s", delay: "0.15s", round: true },
  { left: "24%", color: "bg-emerald-400", w: 5, h: 11, x: "-18px", y: "300px", r: "520deg", dur: "2.7s", delay: "0.3s", round: false },
  { left: "32%", color: "bg-teal-600", w: 8, h: 8, x: "32px", y: "380px", r: "420deg", dur: "3.1s", delay: "0.05s", round: true },
  { left: "40%", color: "bg-amber-300", w: 6, h: 10, x: "-26px", y: "340px", r: "560deg", dur: "3s", delay: "0.4s", round: false },
  { left: "48%", color: "bg-white", w: 5, h: 5, x: "20px", y: "320px", r: "480deg", dur: "2.8s", delay: "0.1s", round: true },
  { left: "56%", color: "bg-teal-400", w: 7, h: 11, x: "-34px", y: "360px", r: "640deg", dur: "3.2s", delay: "0.25s", round: false },
  { left: "64%", color: "bg-emerald-400", w: 6, h: 6, x: "28px", y: "300px", r: "440deg", dur: "2.6s", delay: "0.45s", round: true },
  { left: "72%", color: "bg-amber-300", w: 5, h: 10, x: "-22px", y: "380px", r: "520deg", dur: "3.1s", delay: "0.12s", round: false },
  { left: "80%", color: "bg-teal-500", w: 8, h: 8, x: "30px", y: "330px", r: "500deg", dur: "2.9s", delay: "0.35s", round: true },
  { left: "88%", color: "bg-emerald-400", w: 6, h: 11, x: "-28px", y: "350px", r: "600deg", dur: "3.3s", delay: "0.2s", round: false },
  { left: "94%", color: "bg-amber-300", w: 5, h: 5, x: "18px", y: "310px", r: "460deg", dur: "2.7s", delay: "0.5s", round: true },
] as const;

function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function AfricaYearInReview({ year, stats, milestones, ctaHref }: Props) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => setActive(true));
      return () => cancelAnimationFrame(raf);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${au.home.section} ${au.home.sectionPad}`}
      aria-labelledby="africa-year-review-heading"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-teal-200/70 bg-linear-to-br from-teal-50 via-white to-emerald-50/70 p-8 shadow-[0_28px_70px_-32px_rgba(15,23,42,0.22)] ring-1 ring-teal-900/5 sm:p-10 lg:p-14 dark:border-teal-900/50 dark:from-teal-950/40 dark:via-zinc-900/70 dark:to-zinc-950 dark:ring-white/5">
        {/* Ambient washes */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_15%_0%,rgba(45,212,191,0.16),transparent_60%),radial-gradient(ellipse_60%_55%_at_90%_100%,rgba(13,148,136,0.14),transparent_60%)]"
          aria-hidden
        />
        {/* Twinkling sparkles (hidden on narrow screens where they'd overlap text) */}
        <div className="pointer-events-none absolute inset-0 hidden sm:block" aria-hidden>
          {SPARKLES.map((s, i) => (
            <svg
              key={i}
              className="yir-sparkle absolute text-teal-500/70 dark:text-teal-300/70"
              style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDelay: s.delay }}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0c.5 6 1.5 11 12 12-10.5 1-11.5 6-12 12-.5-6-1.5-11-12-12 10.5-1 11.5-6 12-12z" />
            </svg>
          ))}
        </div>
        {/* One-shot confetti burst when the section scrolls into view */}
        {active ? (
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-full overflow-hidden" aria-hidden>
            {CONFETTI.map((c, i) => (
              <span
                key={i}
                className={`yir-confetti absolute top-0 ${c.color} ${c.round ? "rounded-full" : "rounded-[1px]"}`}
                style={
                  {
                    left: c.left,
                    width: c.w,
                    height: c.h,
                    "--yir-confetti-x": c.x,
                    "--yir-confetti-y": c.y,
                    "--yir-confetti-r": c.r,
                    "--yir-confetti-dur": c.dur,
                    "--yir-confetti-delay": c.delay,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        ) : null}

        <div className="relative">
          <p className={`${au.home.eyebrow} flex items-center gap-2`}>
            <svg viewBox="0 0 24 24" fill="currentColor" className="yir-sparkle h-3.5 w-3.5" aria-hidden>
              <path d="M12 0c.5 6 1.5 11 12 12-10.5 1-11.5 6-12 12-.5-6-1.5-11-12-12 10.5-1 11.5-6 12-12z" />
            </svg>
            <span className="yir-shimmer bg-[linear-gradient(110deg,#0f766e,42%,#99f6e4,52%,#0f766e)] bg-clip-text text-transparent dark:bg-[linear-gradient(110deg,#5eead4,42%,#ffffff,52%,#5eead4)]">
              Wrapping up {year}
            </span>
          </p>
          <h2
            id="africa-year-review-heading"
            className="mt-3 max-w-2xl text-balance font-serif text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl xl:text-[2.75rem] xl:leading-[1.1] dark:text-zinc-50"
          >
            A year of African-led research, impact, and partnership
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            {`As ${year} closes, we're grateful to the researchers, partners, and communities who turned evidence into action across the continent. Here's a look back before we carry the momentum into ${year + 1}.`}
          </p>

          {/* Stat tiles */}
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {stats.map((stat, i) => (
              <li
                key={stat.label}
                className={`yir-reveal ${active ? "is-visible" : ""} rounded-2xl border border-white/70 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800/80 dark:bg-zinc-900/55`}
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <div className="relative flex items-baseline gap-0.5">
                  <span
                    aria-hidden
                    className="yir-glow absolute left-1 top-1/2 h-12 w-16 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.45),transparent_70%)] blur-lg"
                  />
                  <span className="relative z-10 flex items-baseline gap-0.5">
                    <CountUp target={stat.value} active={active} />
                    {stat.suffix ? (
                      <span className="text-3xl font-semibold tracking-tight text-teal-700 sm:text-4xl dark:text-teal-300">
                        {stat.suffix}
                      </span>
                    ) : null}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">{stat.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{stat.caption}</p>
              </li>
            ))}
          </ul>

          {/* Milestone ribbon */}
          {milestones.length > 0 ? (
            <div className="mt-12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-500">
                The year in webinars
              </p>
              <ol className="mt-5 grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
                {milestones.map((m, i) => (
                  <li
                    key={`${m.month}-${i}`}
                    className={`yir-reveal ${active ? "is-visible" : ""} group relative`}
                    style={{ animationDelay: `${200 + i * 90}ms` }}
                  >
                    {/* Connector line + node */}
                    <div className="flex items-center gap-2" aria-hidden>
                      <span className="relative flex size-3 shrink-0 items-center justify-center">
                        <span className="absolute inline-flex size-full rounded-full bg-teal-500/30" />
                        <span className="relative inline-flex size-2 rounded-full bg-teal-600 dark:bg-teal-400" />
                      </span>
                      <span className="yir-flow h-px flex-1 bg-[linear-gradient(90deg,rgba(13,148,136,0.1),rgba(45,212,191,0.6),rgba(13,148,136,0.1))] dark:bg-[linear-gradient(90deg,rgba(45,212,191,0.1),rgba(94,234,212,0.55),rgba(45,212,191,0.1))]" />
                    </div>
                    <Link href={m.href} className="mt-3 block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/40">
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-400">
                        {m.month}
                      </span>
                      <span className="mt-1.5 block text-sm font-medium leading-snug text-zinc-800 line-clamp-3 transition-colors group-hover:text-teal-800 dark:text-zinc-200 dark:group-hover:text-teal-300">
                        {m.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          {/* CTA */}
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <Link
              href={ctaHref}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-linear-to-b from-teal-600 to-teal-700 px-6 text-sm font-semibold text-white shadow-md transition hover:from-teal-500 hover:to-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/50 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
            >
              Carry the momentum into {year + 1}
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
                <path d="M4 10h11M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Animated number that eases up to its target when the section scrolls into view. */
function CountUp({ target, active }: { target: number; active: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const duration = prefersReducedMotion() ? 0 : 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = duration === 0 ? 1 : Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return (
    <span className="bg-linear-to-br from-teal-600 to-emerald-600 bg-clip-text text-4xl font-semibold tracking-tight text-transparent tabular-nums sm:text-5xl dark:from-teal-300 dark:to-emerald-300">
      {display}
    </span>
  );
}
