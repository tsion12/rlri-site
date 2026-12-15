import { africaRoutes } from "@/lib/africa-routes";
import { categorizeAfricaEvents, getEventEndIso } from "@/lib/africa-event-schedule";

export type WebinarProgramOrdinal = "01" | "02" | "03" | "04" | "05";

export type AfricaWebinarSpeaker = {
  name: string;
  role?: string;
  /** Path under /public (e.g. "/africa/speakers/jane-doe.jpg"). Optional until photos exist. */
  photo?: string;
};

/** "webinar" (default) or a special institute-wide event such as the Year-End Quiz. */
export type AfricaEventKind = "webinar" | "quiz";

export type AfricaWebinarEvent = {
  id: string;
  /** Defaults to "webinar". Drives wording such as "Join webinar" vs "Join quiz". */
  kind?: AfricaEventKind;
  title: string;
  subtitle?: string;
  locationDate: string;
  timezoneLine: string;
  summary: string;
  isoDate: string;
  /** Webinar length in minutes; used for live window and moving events to past. */
  durationMinutes: number;
  time: string;
  format: string;
  href: string;
  registerHref: string | null;
  /** Live session link (e.g. Zoom); used for Join buttons when the webinar is live. */
  joinHref?: string | null;
  /** Supporting research team; omit for institute-wide events (e.g. the Year-End Quiz). */
  supportProgram?: WebinarProgramOrdinal;
  tags: string[];
  policyBriefHref: string | null;
  recordingHref: string | null;
  /** Optional confirmed panel; the speaker row is hidden until this is populated. */
  speakers?: AfricaWebinarSpeaker[];
};

export type AfricaEventHighlight = {
  title: string;
  excerpt: string;
  link: string;
  modified: string;
  eventDateISO: string;
  eventEndISO: string;
  registerHref: string | null;
  joinHref?: string | null;
  noun: string;
};

const AFRICA_WEBINAR_EVENTS: AfricaWebinarEvent[] = [
  {
    id: "water-sanitation-2026",
    title: "Assuring Sustainable Water Availability and Safe Sanitation Systems in Africa",
    subtitle: "What Is Working, What Isn't, and Why?",
    locationDate: "Online webinar | Friday, February 27, 2026",
    timezoneLine: "Pan-African webinar session",
    summary:
      "This Pan-African webinar brought together researchers, policy practitioners, and civil society actors to discuss governance, sustainability, and financing challenges affecting water availability and sanitation systems across Africa.",
    isoDate: "2026-02-27T09:00:00-05:00",
    durationMinutes: 90,
    time: "9:00 AM – 10:30 AM (Ottawa, EST)",
    format: "Pan-African Webinar",
    href: africaRoutes.eventWaterSanitation,
    registerHref: null,
    supportProgram: "05",
    tags: ["Water & Sanitation", "Governance"],
    policyBriefHref: africaRoutes.policyBriefs,
    recordingHref: "https://www.youtube.com/watch?v=IIorkFDsOZ0",
  },
  {
    id: "legal-protection-women-girls-2026",
    title: "Strengthening Legal Protection Systems for Women and Girls in Sub-Saharan Africa in the Age of AI",
    locationDate: "Online webinar | Friday, March 27, 2026",
    timezoneLine: "Regional session across Africa and North America",
    summary:
      "This webinar explored why progressive legal frameworks across Africa often fail to translate into real justice for women and girls, examining institutional weaknesses, gender-responsive budgeting, survivor support systems, and accountability mechanisms.",
    isoDate: "2026-03-27T09:00:00-04:00",
    durationMinutes: 90,
    time: "9:00 AM – 10:30 AM (Ottawa, EDT)",
    format: "Online Webinar",
    href: africaRoutes.events,
    registerHref: null,
    supportProgram: "02",
    tags: ["Gender Justice", "Legal Frameworks"],
    policyBriefHref: null,
    recordingHref: "https://www.youtube.com/watch?v=ZnAWHbZ5Gsk",
  },
  {
    id: "middle-east-security-digital-infrastructure-2026",
    title: "Tensions in the Middle East: Implications for African Security and Digital Infrastructure",
    locationDate: "Location: Online | Monday, April 27, 2026",
    timezoneLine:
      "Ottawa (EDT): 9:00 am – 10:00 am | South Africa (SAST): 3:00 pm – 4:00 pm | Kenya / Ethiopia (EAT): 4:00 pm – 5:00 pm | Cameroon/Nigeria (WAT): 2:00 pm – 3:00 pm",
    summary:
      "This event brought together scholars, policymakers, and practitioners to examine the economic, security, and political implications of the evolving Middle East crisis for Africa, with special focus on digital infrastructure resilience.",
    isoDate: "2026-04-27T09:00:00-04:00",
    durationMinutes: 60,
    time: "9:00 AM – 10:00 AM (Ottawa, EDT)",
    format: "Online Webinar",
    href: africaRoutes.eventNextWebinar,
    registerHref:
      "https://docs.google.com/forms/d/e/1FAIpQLSfGSPxWyIdYLIXDRPWZs4XezOXcBZ09rV3yxnPze1DXZ3lXxA/viewform?usp=publish-editor",
    supportProgram: "04",
    tags: ["Security", "Digital Infrastructure"],
    policyBriefHref: null,
    recordingHref: "https://youtu.be/tf52SsxgKAs",
  },
  {
    id: "rethinking-climate-adaptation-africa-2026",
    title: "Rethinking Climate Adaptation in Africa",
    subtitle:
      "Evidence from a Sahel Climate–Conflict Synthesis, Disinformation Research, and Local Practice in Sierra Leone",
    locationDate: "Online webinar | Friday, May 29, 2026",
    timezoneLine:
      "Ottawa: 9:00 – 10:30 AM (EDT) | West Africa: 1:00 – 2:30 PM | North Africa: 2:00 – 3:30 PM | Central & Southern Africa: 3:00 – 4:30 PM | East Africa: 4:00 – 5:30 PM",
    summary:
      "Across Africa, climate change is no longer a future risk but a lived reality. This webinar recentres locally grounded adaptation in African climate responses by bringing together three complementary perspectives: evidence from a Sahel-focused climate-conflict-migration synthesis under the BAOBAB initiative; expert insight on climate misinformation and disinformation and their implications for adaptation governance; and lived experience from local practice in high-risk communities in Sierra Leone.",
    isoDate: "2026-05-29T09:00:00-04:00",
    durationMinutes: 90,
    time: "9:00 AM – 10:30 AM (Ottawa, EDT)",
    format: "Online Webinar",
    href: africaRoutes.eventClimateAdaptation,
    registerHref:
      "https://docs.google.com/forms/d/e/1FAIpQLSdgvJw-YcKHoeblL1dUp3JeTuuy0j4oXMT7N1mper6-JIkPsg/viewform?usp=publish-editor",
    supportProgram: "03",
    tags: ["Climate Adaptation", "Information Integrity"],
    policyBriefHref: null,
    recordingHref: "https://youtu.be/Vqeuq92azaQ",
  },
  {
    id: "ebola-drc-responses-2026",
    title:
      "How Conflict, Aid Cuts, and Misinformation are Redefining Ebola Responses in DRC",
    subtitle: "What Past Outbreaks Should Have Already Taught Us",
    locationDate: "Online webinar | Friday, June 12, 2026",
    timezoneLine:
      "Ottawa: 8:30 – 10:00 AM (EDT) | West Africa: 1:30 – 3:00 PM | Central & Southern Africa: 2:30 – 4:00 PM | East Africa: 3:30 – 5:00 PM",
    summary:
      "Nearly five decades after Ebola was first identified in Yambuku, DRC, the country faces its 17th outbreak—driven by misinformation, conflict, and aid cuts. This webinar asks why Ebola persists despite decades of response experience and what must change to stop outbreaks at their source.",
    isoDate: "2026-06-12T08:30:00-04:00",
    durationMinutes: 90,
    time: "8:30 AM – 10:00 AM (Ottawa, EDT)",
    format: "Online Webinar",
    href: africaRoutes.eventEbolaDrc,
    registerHref: "https://forms.gle/1bn8g7Tu2ZQGcMm36",
    supportProgram: "05",
    tags: ["Public Health", "DRC", "Conflict & Governance"],
    policyBriefHref: null,
    recordingHref: "https://www.youtube.com/watch?v=7ZUWJGUmvvE",
  },
  {
    id: "teaching-for-views-2026",
    title: "Teaching for Views: Social Media and the Emerging Digital Risks in African Classrooms",
    locationDate: "Location: Online | Friday, June 26, 2026",
    timezoneLine:
      "Ottawa (EDT): 9:00 am – 10:00 am | South Africa (SAST): 3:00 pm – 4:00 pm | Kenya / Ethiopia (EAT): 4:00 pm – 5:00 pm | Cameroon/Nigeria (WAT): 2:00 pm – 3:00 pm",
    summary:
      "Across Africa, Gen Z educators equipped with smartphones are transforming classrooms into content-creation studios. This webinar brings together digital futures experts, researchers, educators, and parents to examine the trend of using students for social media content, its risks to children's digital rights and dignity, and lessons from both good practice and harmful misuse.",
    isoDate: "2026-06-26T09:00:00-04:00",
    durationMinutes: 60,
    time: "9:00 AM – 10:00 AM (Ottawa, EDT)",
    format: "Online Webinar",
    href: africaRoutes.eventTeachingForViews,
    registerHref: "https://forms.gle/nMUV9DLcBfuufU4Q7",
    supportProgram: "02",
    tags: ["Digital Rights", "Education", "Child Protection"],
    policyBriefHref: africaRoutes.policyBriefs,
    recordingHref: "https://youtu.be/YD2DqNYMBiY",
  },
  {
    id: "chokepoints-hormuz-bab-el-mandeb-2026",
    title:
      "Chokepoints and Consequences: How Hormuz and Bab el-Mandeb Are Reshaping the Horn of Africa's Economy and Security",
    locationDate: "Location: Online | Friday, August 28, 2026",
    timezoneLine:
      "Ottawa (EDT): 9:00 am – 10:30 am | South Africa (SAST): 3:00 pm – 4:30 pm | Kenya / Ethiopia (EAT): 4:00 pm – 5:30 pm | Cameroon/Nigeria (WAT): 2:00 pm – 3:30 pm",
    summary:
      "Disruptions and naval blockades in the Strait of Hormuz and the Bab el-Mandeb Strait ripple directly into the Horn of Africa, driving fuel price spikes, food insecurity, trade delays, and security vulnerabilities. This webinar offers a political economy analysis of how maritime volatility affects import-dependent economies, port revenues, regional trade routes, and cross-border security dynamics.",
    isoDate: "2026-08-28T09:00:00-04:00",
    durationMinutes: 90,
    time: "9:00 AM – 10:30 AM (Ottawa, EDT)",
    format: "Online Webinar",
    href: africaRoutes.eventChokepoints,
    registerHref: "https://forms.gle/7cyFuhn7CPAdqEAv5",
    joinHref: "https://us06web.zoom.us/j/82865065750?pwd=XfUcu73YMIOrIbA2XhWUooHn8O63An.1",
    supportProgram: "04",
    tags: ["Maritime Security", "Horn of Africa", "Trade & Economy"],
    policyBriefHref: null,
    recordingHref: "https://youtu.be/0i1c4y_FGBU",
  },
  {
    id: "waste-to-wealth-recycling-2026",
    title:
      "Turning Waste into Wealth: How Creative Recycling Can Drive Environmental Sustainability in African Schools",
    locationDate: "Location: Online | Friday, October 30, 2026",
    timezoneLine:
      "Ottawa (EDT): 9:00 am – 10:30 am | South Africa (SAST): 3:00 pm – 4:30 pm | Kenya / Ethiopia (EAT): 4:00 pm – 5:30 pm | Cameroon/Nigeria (WAT): 2:00 pm – 3:30 pm",
    summary:
      "Across Africa, rapid urbanization and weak waste management have turned schools into focal points for plastic, paper, and organic waste, often disposed of through toxic open burning. This webinar explores how creative recycling and circular-economy initiatives can transform campus waste into functional infrastructure, teach students green-economy entrepreneurial skills, and turn schools into centers for environmental stewardship.",
    isoDate: "2026-10-30T09:00:00-04:00",
    durationMinutes: 90,
    time: "9:00 AM – 10:30 AM (Ottawa, EDT)",
    format: "Online Webinar",
    href: africaRoutes.eventWasteToWealth,
    registerHref:
      "https://docs.google.com/forms/d/e/1FAIpQLSe7DrKLf75_w2PFDWRVGh4E360RH6NgL0YmbeiUOw2OrlPLfg/viewform?usp=publish-editor",
    supportProgram: "03",
    tags: ["Environmental Sustainability", "Circular Economy", "Education"],
    policyBriefHref: null,
    recordingHref: null,
  },
  {
    id: "congo-basin-climate-health-2026",
    title:
      "Linking Climate Adaptation and Health Access for Baka and Bantu Indigenous Communities in the Congo Basin",
    locationDate: "Location: Online | Friday, 27 November 2026",
    timezoneLine:
      "Ottawa (EST): 8:00 am – 9:30 am | South Africa (SAST): 3:00 pm – 4:30 pm | Kenya / Ethiopia (EAT): 4:00 pm – 5:30 pm | Cameroon/Nigeria (WAT): 2:00 pm – 3:30 pm",
    summary:
      "This webinar explores how integrating climate adaptation and health systems can address the compounded vulnerabilities of indigenous forest-dependent Baka and Bantu communities in Eastern Cameroon, highlighting community-led monitoring, livelihood support, and grassroots health access.",
    isoDate: "2026-11-27T08:00:00-05:00",
    durationMinutes: 90,
    time: "8:00 AM – 9:30 AM (Ottawa, EST)",
    format: "Online Webinar",
    href: africaRoutes.eventCongoBasinHealth,
    registerHref: "https://forms.gle/j6ykGeRLHTaXkZ8p8",
    supportProgram: "03",
    tags: ["Climate Adaptation", "Health Access", "Indigenous Rights"],
    policyBriefHref: null,
    recordingHref: null,
    speakers: [
      {
        name: "Nicodeme Tchamou",
        role: "Speaker",
        photo: "/assets/nov_27/nicodeme-tchamou.png",
      },
      {
        name: "Nyong Harrison Ndukong",
        role: "Speaker",
        photo: "/assets/nov_27/nyong-harrison-ndukong.png",
      },
      {
        name: "Dr. Ghislain Tikeng Agoum",
        role: "Speaker",
        photo: "/assets/nov_27/ghislain-tikeng-agoum.png",
      },
      {
        name: "Abigail Peace Nathaniel",
        role: "Moderator",
        photo: "/assets/nov_27/abigail-peace-nathaniel.png",
      },
    ],
  },
  {
    id: "rlri-year-end-quiz-2026",
    kind: "quiz",
    title: "RLRI Year-End Quiz 2026",
    subtitle: "A live, festive quiz on everything we shared this year",
    locationDate: "Live on Zoom | Friday, 18 December 2026",
    timezoneLine:
      "Ottawa (EST): 8:00 am – 9:00 am | Cameroon/Nigeria (WAT): 2:00 pm – 3:00 pm | South Africa (SAST): 3:00 pm – 4:00 pm | Kenya / Ethiopia (EAT): 4:00 pm – 5:00 pm",
    summary:
      "Close out 2026 with the RLRI Africa Program community. Play live on your phone, no app needed, and test what you know about our 2026 webinars, blogs and policy briefs. Ten winners share $360 in prizes: the top five players in each part.",
    isoDate: "2026-12-18T08:00:00-05:00",
    durationMinutes: 60,
    time: "4:00 PM EAT · 2:00 PM WAT · 8:00 AM EST",
    format: "Live Online Quiz",
    href: africaRoutes.eventYearEndQuiz,
    registerHref: "https://forms.cloud.microsoft/r/7wd5e9AStn",
    tags: ["Year-End Quiz", "Community", "Prizes"],
    policyBriefHref: null,
    recordingHref: null,
  },
];

/** Lower-case noun for an event's call-to-action labels ("Join webinar", "Join quiz"). */
export function eventNoun(event: Pick<AfricaWebinarEvent, "kind">): string {
  return event.kind === "quiz" ? "quiz" : "webinar";
}

function toMillis(isoDate: string) {
  return new Date(isoDate).getTime();
}

export function getAfricaWebinarEvents() {
  return [...AFRICA_WEBINAR_EVENTS].sort((a, b) => toMillis(a.isoDate) - toMillis(b.isoDate));
}

/** Find the webinar whose detail page lives at `href` (used by detail routes for SEO). */
export function getAfricaWebinarEventByHref(href: string): AfricaWebinarEvent | null {
  return AFRICA_WEBINAR_EVENTS.find((event) => event.href === href) ?? null;
}

export function getCategorizedAfricaEvents(now = new Date()) {
  return categorizeAfricaEvents(getAfricaWebinarEvents(), now.getTime());
}

export function getUpcomingAfricaEventHighlight(now = new Date()): AfricaEventHighlight | null {
  const next = getCategorizedAfricaEvents(now).upcoming[0];
  if (!next) return null;

  return {
    title: next.title,
    excerpt: next.summary,
    link: next.href,
    modified: now.toISOString(),
    eventDateISO: next.isoDate,
    eventEndISO: getEventEndIso(next),
    registerHref: next.registerHref,
    joinHref: next.joinHref ?? null,
    noun: eventNoun(next),
  };
}
