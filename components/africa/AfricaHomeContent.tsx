import { AfricaHero } from "@/components/africa/AfricaHero";
import { AfricaCommunityUpdateSection } from "@/components/africa/AfricaCommunityUpdateSection";
import { AfricaHomeGallery } from "@/components/africa/AfricaHomeGallery";
import { AfricaImpactShowcase } from "@/components/africa/AfricaImpactShowcase";
import { AfricaHomePrograms } from "@/components/africa/AfricaHomePrograms";
import { AfricaLatestNews } from "@/components/africa/AfricaLatestNews";
import {
  AfricaYearInReview,
  type YearInReviewMilestone,
  type YearInReviewStat,
} from "@/components/africa/AfricaYearInReview";
import { getAfricaPostsPreview } from "@/lib/wp";
import { getAfricaWebinarEvents, getUpcomingAfricaEventHighlight } from "@/lib/africa-events";
import { africaCollaborators, africaPresenceCountries } from "@/lib/africa-collaborators";
import { africaRoutes } from "@/lib/africa-routes";

const REVIEW_YEAR = 2026;

function buildYearInReview() {
  const webinars = getAfricaWebinarEvents().filter(
    (event) => new Date(event.isoDate).getFullYear() === REVIEW_YEAR,
  );
  const monthDay = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });

  const milestones: YearInReviewMilestone[] = webinars.map((event) => ({
    month: monthDay.format(new Date(event.isoDate)),
    title: event.title,
    href: event.href,
  }));

  const stats: YearInReviewStat[] = [
    {
      value: webinars.length,
      label: "Webinars hosted",
      caption: "Research-driven sessions convening experts across the continent.",
    },
    {
      value: africaPresenceCountries.length,
      label: "Countries of active presence",
      caption: "Field teams and partnerships delivering evidence into practice.",
    },
    {
      value: africaCollaborators.length,
      label: "Partners & collaborators",
      caption: "Institutions advancing African-led solutions together.",
    },
  ];

  return { stats, milestones };
}

export async function AfricaHomeContent() {
  const africaPosts = await getAfricaPostsPreview(3);
  const upcomingEvent = getUpcomingAfricaEventHighlight();
  const latestPosts = africaPosts.slice(0, 3);
  const featuredPost = latestPosts.find((post) => post.featuredImage) ?? latestPosts[0] ?? null;
  const { stats, milestones } = buildYearInReview();

  return (
    <>
      <AfricaHero featuredPost={featuredPost} upcomingEvent={upcomingEvent} />
      <AfricaYearInReview
        year={REVIEW_YEAR}
        stats={stats}
        milestones={milestones}
        ctaHref={africaRoutes.events}
      />
      <AfricaCommunityUpdateSection />
      <AfricaLatestNews posts={latestPosts} />
      <AfricaHomeGallery />
      <AfricaImpactShowcase />
      <AfricaHomePrograms />
    </>
  );
}
