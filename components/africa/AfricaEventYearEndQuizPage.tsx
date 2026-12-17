import Image from "next/image";
import Link from "next/link";
import { AddToCalendarButton } from "@/components/africa/AddToCalendarButton";
import { EventWebinarStatus } from "@/components/africa/EventWebinarStatus";
import { getEventEndIso } from "@/lib/africa-event-schedule";
import { eventNoun, getAfricaWebinarEventByHref, getAfricaWebinarEvents } from "@/lib/africa-events";
import { africaRoutes } from "@/lib/africa-routes";

const POSTER_ANNOUNCEMENT = "/assets/dec_18/year-end-quiz-announcement.png";
const POSTER_GET_READY = "/assets/dec_18/year-end-quiz-get-ready.png";

/** Festive string-light bulbs along the top of the hero (decorative). */
const BULBS = [
  "bg-red-500",
  "bg-teal-200",
  "bg-white",
  "bg-amber-400",
  "bg-red-500",
  "bg-teal-200",
  "bg-amber-400",
  "bg-white",
  "bg-red-500",
  "bg-teal-200",
  "bg-amber-400",
  "bg-white",
  "bg-red-500",
  "bg-teal-200",
] as const;

/** Soft "snow" dots scattered across dark sections (decorative). */
const SNOW = [
  { top: "18%", left: "6%", size: 6 },
  { top: "62%", left: "3%", size: 4 },
  { top: "30%", left: "44%", size: 5 },
  { top: "78%", left: "38%", size: 7 },
  { top: "12%", left: "58%", size: 4 },
  { top: "86%", left: "62%", size: 5 },
  { top: "48%", left: "92%", size: 6 },
  { top: "24%", left: "97%", size: 4 },
] as const;

const TIME_ZONES = [
  { region: "Kenya / Ethiopia", zone: "EAT", time: "4:00 – 5:00 PM" },
  { region: "South Africa", zone: "SAST", time: "3:00 – 4:00 PM" },
  { region: "Cameroon / Nigeria", zone: "WAT", time: "2:00 – 3:00 PM" },
  { region: "Ottawa", zone: "EST", time: "8:00 – 9:00 AM" },
] as const;

const PRIZES = [
  {
    value: "10",
    label: "Winners",
    box: "bg-red-600",
    ribbon: "bg-amber-400",
    bow: "border-amber-400",
    text: "text-white",
  },
  {
    value: "$360",
    label: "In prizes",
    box: "bg-amber-400",
    ribbon: "bg-red-600",
    bow: "border-red-600",
    text: "text-teal-950",
  },
  {
    value: "Top 5",
    label: "In each part",
    box: "bg-teal-300",
    ribbon: "bg-teal-600",
    bow: "border-teal-600",
    text: "text-teal-950",
  },
] as const;

const HOW_IT_WORKS = [
  {
    title: "Register",
    body: "Fill in the short form. Your confirmation email arrives right away with the Zoom link.",
  },
  {
    title: "Join on Zoom",
    body: "Come into the Zoom room on Friday 18 December. Your host walks everyone through the game.",
  },
  {
    title: "Play on your phone",
    body: "Scan the QR code or tap the game link in the Zoom chat. No app to install.",
  },
  {
    title: "Two parts, two leaderboards",
    body: "The quiz runs in Part A and Part B. The top five players in each part win a prize.",
  },
] as const;

const QUIZ_DAY_TIPS = [
  "Use Wi-Fi or a strong mobile signal so every question loads quickly.",
  "Playing on the same phone as Zoom? Keep your Zoom video off to save data.",
  "Easiest setup: Zoom on a laptop, the game on your phone.",
  "Can't scan the QR code? The direct game link is in the Zoom chat and in your reminder email.",
  "Join a few minutes early so you are in before Question 1.",
] as const;

/** Quick help for players (#help). Public page: never add the Zoom meeting ID or passcode here. */
const QUICK_HELP = [
  {
    title: "Joining Zoom",
    items: [
      {
        question: "The Zoom link doesn’t open.",
        answer: "Open the Zoom app, tap Join, and enter the meeting ID and passcode from your “How to join” email.",
      },
      {
        question: "It says I’m in the waiting room.",
        answer: "Stay there. We’ll let you in.",
      },
      {
        question: "I can’t hear anything.",
        answer: "Tap Join Audio in Zoom and choose Wi-Fi or internet audio. Then turn up your phone’s volume.",
      },
    ],
  },
  {
    title: "Joining the game",
    items: [
      {
        question: "Where is the game link?",
        answer:
          "In the Zoom chat. If you joined late, you may not see older messages, so write “link please” in the chat and we’ll post it again.",
      },
      {
        question: "The QR code won’t scan.",
        answer:
          "Tap the game link in the Zoom chat instead. If you’re using one phone for both Zoom and the game, always use the link.",
      },
      {
        question: "The link or code doesn’t work.",
        answer:
          "The game opens only when the host starts it. Wait a few seconds and try again. You can also go to play.triviamaker.com and type the code shown on the screen.",
      },
      {
        question: "My name is already taken.",
        answer: "Add your country, for example “Mary Banda Zambia”.",
      },
      {
        question: "I’m stuck on Get Ready!",
        answer:
          "That’s normal before the game starts. The first question appears by itself. If others are already answering, refresh the page.",
      },
      {
        question: "I’m late. Can I still play?",
        answer:
          "Yes. Open the game link and type your full name. You’ll miss the points for questions already played.",
      },
    ],
  },
  {
    title: "During the game",
    items: [
      {
        question: "A question doesn’t load.",
        answer: "Refresh the page.",
      },
      {
        question: "I lost my connection.",
        answer:
          "Open the same game link again on the same phone and browser. You’ll keep your points and rejoin at the next question.",
      },
      {
        question: "My phone is slow.",
        answer: "Turn off your Zoom video and close other apps. If you can, switch to Wi-Fi or a stronger signal.",
      },
      {
        question: "I tapped the wrong answer.",
        answer: "Your first tap is final. Get ready for the next question!",
      },
    ],
  },
  {
    title: "Part B and winners",
    items: [
      {
        question: "My Part A link doesn’t work for Part B.",
        answer: "Part B has a new link. Look for the newest one in the Zoom chat, and type the same name again.",
      },
      {
        question: "I think my score is wrong.",
        answer: "Write to Peace in the Zoom chat and we’ll check it.",
      },
      {
        question: "How do I know if I’ve won?",
        answer:
          "We announce provisional winners on Zoom, so please stay until the end. We confirm every winner by email after checking. Each person can win in one part only.",
      },
    ],
  },
] as const;

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Deterministic "27 Nov" label from the ISO date (no timezone math, so SSR and client agree). */
function shortDate(isoDate: string) {
  const [, month, day] = isoDate.slice(0, 10).split("-");
  return `${Number(day)} ${MONTHS_SHORT[Number(month) - 1] ?? ""}`;
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
      <path d="M4.5 10.5l3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M6.5 4.8v10.4a.8.8 0 001.2.7l8.3-5.2a.8.8 0 000-1.4L7.7 4.1a.8.8 0 00-1.2.7z" />
    </svg>
  );
}

function Snow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {SNOW.map((flake) => (
        <span
          key={`${flake.top}-${flake.left}`}
          className="absolute rounded-full bg-white/15"
          style={{ top: flake.top, left: flake.left, width: flake.size, height: flake.size }}
        />
      ))}
    </div>
  );
}

export function AfricaEventYearEndQuizPage() {
  const event = getAfricaWebinarEventByHref(africaRoutes.eventYearEndQuiz);
  if (!event) return null;

  const registerHref = event.registerHref;

  // This year's webinars with a recording: the quiz questions are drawn from these.
  const studyList = getAfricaWebinarEvents()
    .filter((item) => eventNoun(item) === "webinar" && item.isoDate.startsWith("2026") && item.recordingHref)
    .reverse();

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden bg-linear-to-br from-teal-800 via-teal-900 to-teal-950 text-white">
        <Snow />

        {/* String lights */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-16">
          <svg className="absolute inset-x-0 top-0 h-10 w-full" viewBox="0 0 1400 40" preserveAspectRatio="none">
            <path d="M0 6 Q 175 38 350 10 T 700 10 T 1050 10 T 1400 8" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
          </svg>
          <ul className="absolute inset-x-0 top-0 flex justify-between px-[3%]">
            {BULBS.map((color, index) => (
              <li
                key={index}
                className="flex flex-col items-center"
                style={{ marginTop: `${10 + Math.round(10 * Math.abs(Math.sin(index * 0.9)))}px` }}
              >
                <span className="h-1.5 w-2 rounded-t-sm bg-zinc-800/80" />
                <span
                  className={`h-4 w-3 rounded-b-full rounded-t-[40%] ${color} shadow-[0_0_14px_2px_rgba(255,255,255,0.25)] motion-safe:animate-pulse`}
                  style={{ animationDelay: `${(index % 5) * 0.4}s`, animationDuration: "2.6s" }}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pb-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center rounded-full bg-amber-400 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-teal-950">
                RLRI Year-End Quiz 2026
              </span>

              <h1 className="mt-6 text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
                Ready <br className="hidden sm:block" />
                to <span className="text-teal-200">play?</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-teal-50/85 sm:text-xl">
                A live, festive quiz on what we shared in 2026: our webinars, blogs and policy briefs. Play on
                your phone, climb the leaderboard, and close out the year with the RLRI Africa Program community.
              </p>

              {/* Date ticket */}
              <div className="mt-8 flex max-w-xl overflow-hidden rounded-2xl bg-white text-teal-950 shadow-[0_22px_50px_-24px_rgba(0,0,0,0.6)]">
                <div className="flex shrink-0 flex-col items-center justify-center bg-red-600 px-5 py-4 text-white sm:px-7">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-100">Fri</span>
                  <span className="text-3xl font-black leading-none sm:text-4xl">18 Dec</span>
                </div>
                <div className="flex min-w-0 flex-col justify-center px-5 py-4 sm:px-6">
                  <p className="text-sm font-bold sm:text-base">4:00 PM EAT · 2:00 PM WAT · 8:00 AM EST</p>
                  <p className="mt-1 text-sm text-zinc-600">Live on Zoom · play on your phone, no app needed</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {registerHref ? (
                  <a
                    href={registerHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-amber-400 px-8 text-sm font-bold uppercase tracking-[0.12em] text-teal-950 shadow-[0_6px_0_0_rgb(180,120,20)] transition hover:-translate-y-0.5 hover:bg-amber-300 active:translate-y-0.5 active:shadow-none"
                  >
                    Register to play
                  </a>
                ) : null}
                <AddToCalendarButton event={event} variant="outline" />
                <Link
                  href={africaRoutes.events}
                  className="inline-flex min-h-11 items-center justify-center rounded-lg px-4 text-sm font-semibold text-teal-100 underline-offset-4 transition hover:text-white hover:underline"
                >
                  Back to events
                </Link>
              </div>

              <p className="mt-4 text-xs text-teal-100/70">Free to join. Your Zoom link arrives by email as soon as you register.</p>
            </div>

            {/* Poster */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div aria-hidden="true" className="absolute -inset-6 rounded-[2.5rem] bg-teal-300/10 blur-2xl" />
              <div className="relative rotate-2 overflow-hidden rounded-3xl border-4 border-white/90 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] transition duration-500 hover:rotate-0">
                <Image
                  src={POSTER_ANNOUNCEMENT}
                  alt="RLRI Year-End Quiz 2026 poster: Ready to play? Friday 18 December, 4:00 PM EAT, 2:00 PM WAT, 8:00 AM EST, live on Zoom. 10 winners, $360 in prizes, top 5 in each part."
                  width={1080}
                  height={1350}
                  priority
                  sizes="(max-width: 1024px) 90vw, 520px"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Countdown band ───────────── */}
      <section className="border-b border-teal-900/40 bg-teal-950 py-8 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <EventWebinarStatus
              startISO={event.isoDate}
              endISO={getEventEndIso(event)}
              title="Friday 18 December · 60 minutes of live play"
              registerHref={event.registerHref}
              joinHref={event.joinHref}
              noun="quiz"
            />
            <p className="max-w-sm text-sm leading-relaxed text-teal-100/80">
              Questions are timed and the leaderboard moves fast. Join a few minutes early so you are ready for
              Question 1.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────── Prizes ───────────── */}
      <section className="bg-white py-20 dark:bg-zinc-950 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-red-600 dark:text-red-400">
                Prizes
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
                Ten winners. Two chances to win.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                The quiz is played in two parts. The five highest scorers in Part A and the five highest scorers
                in Part B each win a share of $360 in prizes. A slow start in Part A? Part B is a fresh
                leaderboard.
              </p>
            </div>

            <ul className="grid grid-cols-3 gap-4 sm:gap-6">
              {PRIZES.map((prize) => (
                <li key={prize.label} className="flex flex-col items-center">
                  {/* Gift box */}
                  <div className="relative w-full">
                    <div aria-hidden="true" className="relative mx-auto -mb-1 flex h-6 w-1/2 justify-center">
                      <span className={`h-6 w-6 -rotate-30 rounded-full border-4 ${prize.bow}`} />
                      <span className={`h-6 w-6 rotate-30 rounded-full border-4 ${prize.bow}`} />
                    </div>
                    <div className={`relative h-5 rounded-t-lg ${prize.box} brightness-110`}>
                      <span aria-hidden="true" className={`absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 ${prize.ribbon}`} />
                    </div>
                    <div
                      className={`relative flex aspect-square flex-col items-center justify-center rounded-b-xl ${prize.box} shadow-[0_20px_40px_-20px_rgba(15,23,42,0.5)]`}
                    >
                      <span aria-hidden="true" className={`absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 ${prize.ribbon} opacity-80`} />
                      <span className={`relative rounded-md px-2 text-center text-2xl font-black leading-none sm:text-4xl ${prize.text}`}>
                        {prize.value}
                      </span>
                      <span className={`relative mt-2 text-center text-[10px] font-bold uppercase tracking-[0.14em] sm:text-xs ${prize.text}`}>
                        {prize.label}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── How it works + time zones ───────────── */}
      <section className="border-y border-zinc-200/80 bg-zinc-50 py-20 dark:border-zinc-800 dark:bg-zinc-900/40 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-teal-700 dark:text-teal-400">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Four steps from your sofa to the leaderboard
          </h2>

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((step, index) => (
              <li
                key={step.title}
                className="relative rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-teal-700 text-lg font-black text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-14">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
              Your local time · Friday 18 December
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-800 lg:grid-cols-4">
              {TIME_ZONES.map((tz) => (
                <li key={tz.zone} className="bg-white px-5 py-5 dark:bg-zinc-950">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-400">
                    {tz.zone}
                  </p>
                  <p className="mt-1 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">{tz.time}</p>
                  <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">{tz.region}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── Get quiz ready ───────────── */}
      <section className="relative overflow-hidden bg-linear-to-b from-teal-900 to-teal-950 py-20 text-white sm:py-24">
        <Snow />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <span className="inline-flex rounded-full bg-amber-400 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-teal-950">
                Study guide
              </span>
              <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
                Get quiz <span className="text-teal-200">ready!</span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-teal-50/80">
                Every question comes from what the Africa Program published and hosted this year. A little
                revision goes a long way.
              </p>

              <ol className="mt-8 space-y-4">
                {[
                  {
                    step: "Step 1",
                    title: "Review RLRI Africa Program blogs",
                    href: africaRoutes.blogs,
                    cta: "Read the blogs",
                  },
                  {
                    step: "Step 2",
                    title: "Watch webinar recordings",
                    href: "#study-list",
                    cta: "See the study list",
                  },
                  {
                    step: "Step 3",
                    title: "Skim our policy briefs",
                    href: africaRoutes.policyBriefs,
                    cta: "Browse policy briefs",
                  },
                ].map((item) => (
                  <li
                    key={item.step}
                    className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-sm sm:p-5"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-teal-950">
                      <CheckIcon className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300">{item.step}</p>
                      <p className="mt-0.5 text-base font-bold leading-snug sm:text-lg">{item.title}</p>
                    </div>
                    <Link
                      href={item.href}
                      className="hidden shrink-0 text-sm font-semibold text-teal-200 underline-offset-4 hover:text-white hover:underline sm:inline"
                    >
                      {item.cta}
                    </Link>
                  </li>
                ))}
              </ol>

              <p className="mt-10 text-3xl font-black tracking-tight sm:text-4xl">
                Prepare. <span className="text-teal-200">Participate.</span> <span className="text-amber-400">Win.</span>
              </p>
            </div>

            <div id="study-list" className="scroll-mt-24">
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-200/80">
                2026 webinar recordings
              </h3>
              <ul className="mt-5 grid gap-3">
                {studyList.map((item) => (
                  <li key={item.id}>
                    <div className="group flex items-start gap-4 rounded-2xl bg-white/95 p-4 text-zinc-900 shadow-sm transition hover:bg-white">
                      <span className="mt-0.5 shrink-0 rounded-lg bg-teal-700 px-2.5 py-1.5 text-center text-[11px] font-bold uppercase leading-tight tracking-wide text-white">
                        {shortDate(item.isoDate)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={item.href}
                          className="text-sm font-semibold leading-snug text-zinc-900 hover:text-teal-800 hover:underline"
                        >
                          {item.title}
                        </Link>
                        <p className="mt-1 text-xs text-zinc-500">{item.tags.join(" · ")}</p>
                      </div>
                      <a
                        href={item.recordingHref ?? undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Watch the recording: ${item.title}`}
                        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-500"
                      >
                        <PlayIcon className="size-4" />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Quiz-day checklist + posters ───────────── */}
      <section className="bg-white py-20 dark:bg-zinc-950 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-teal-700 dark:text-teal-400">
                On the day
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Quiz-day checklist
              </h2>
              <ul className="mt-8 space-y-4">
                {QUIZ_DAY_TIPS.map((tip) => (
                  <li key={tip} className="flex gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-teal-700/10 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300">
                      <CheckIcon className="size-3.5" />
                    </span>
                    <span className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{tip}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Questions about your registration? Reply to your confirmation email or write to{" "}
                <a
                  href="mailto:contact@reallifeinstitute.org"
                  className="font-medium text-teal-800 underline underline-offset-2 hover:text-teal-600 dark:text-teal-300"
                >
                  contact@reallifeinstitute.org
                </a>
                .
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-red-600 dark:text-red-400">
                Spread the word
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Bring a friend to the leaderboard
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Share a poster with colleagues and classmates. Tap one to open it full size.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  { src: POSTER_ANNOUNCEMENT, label: "Ready to play?" },
                  { src: POSTER_GET_READY, label: "Get quiz ready!" },
                ].map((poster) => (
                  <a
                    key={poster.src}
                    href={poster.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block overflow-hidden rounded-2xl border border-zinc-200/80 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800"
                  >
                    <Image
                      src={poster.src}
                      alt={`RLRI Year-End Quiz 2026 poster: ${poster.label}`}
                      width={1080}
                      height={1350}
                      sizes="(max-width: 1024px) 45vw, 300px"
                      className="h-auto w-full"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Quick help (#help) ───────────── */}
      <section
        id="help"
        aria-labelledby="help-heading"
        className="scroll-mt-20 border-t border-zinc-200/80 bg-zinc-50 py-20 dark:border-zinc-800 dark:bg-zinc-900/40 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 id="help-heading" className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Quick help for players
            </h2>

            <p className="mt-6 rounded-2xl bg-teal-700/10 px-5 py-4 text-base leading-relaxed text-zinc-700 dark:bg-teal-400/15 dark:text-zinc-300">
              <strong className="font-semibold text-zinc-900 dark:text-zinc-50">Try this first:</strong> refresh the
              game page. If that doesn’t work, open the newest game link in the Zoom chat again.
            </p>

            {QUICK_HELP.map((group) => (
              <div key={group.title} className="mt-10">
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-400">
                  {group.title}
                </h3>
                <div className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <details
                      key={item.question}
                      className="group rounded-2xl border border-zinc-200/80 bg-white open:border-teal-200/80 open:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:open:border-teal-800/50"
                    >
                      <summary className="flex cursor-pointer list-none items-start gap-3 rounded-2xl px-5 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/40 [&::-webkit-details-marker]:hidden">
                        <span className="min-w-0 flex-1 text-base font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-500 transition-colors group-open:border-teal-600 group-open:bg-teal-700 group-open:text-white dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:group-open:border-teal-600 dark:group-open:bg-teal-700 dark:group-open:text-white"
                        >
                          <svg
                            className="size-3.5 transition-transform group-open:rotate-180"
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      </summary>
                      <p className="border-t border-zinc-100 px-5 pb-5 pt-4 text-base leading-relaxed text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
                        {item.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            ))}

            <p className="mt-10 rounded-2xl bg-teal-700/10 px-5 py-4 text-base leading-relaxed text-zinc-700 dark:bg-teal-400/15 dark:text-zinc-300">
              <strong className="font-semibold text-zinc-900 dark:text-zinc-50">Still stuck?</strong> Write HELP in the
              Zoom chat with your name and what you see on your screen. Then go back to your game tab.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────── Final CTA ───────────── */}
      <section className="relative overflow-hidden bg-red-600 py-16 text-white sm:py-20">
        <div aria-hidden="true" className="absolute -right-16 -top-16 size-64 rounded-full bg-amber-400/25 blur-2xl" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-red-100">
              Friday 18 December · Live on Zoom
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Save your spot on the leaderboard</h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-red-50/90">
              Registration takes a minute. We will see you there, and good luck!
            </p>
          </div>
          {registerHref ? (
            <a
              href={registerHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-amber-400 px-8 text-sm font-bold uppercase tracking-[0.12em] text-teal-950 shadow-[0_6px_0_0_rgb(180,120,20)] transition hover:-translate-y-0.5 hover:bg-amber-300 active:translate-y-0.5 active:shadow-none"
            >
              Register to play
            </a>
          ) : null}
        </div>
      </section>
    </>
  );
}
