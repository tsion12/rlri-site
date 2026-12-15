import { AfricaEventYearEndQuizPage } from "@/components/africa/AfricaEventYearEndQuizPage";
import { JsonLd } from "@/components/JsonLd";
import { eventDetailMetadata } from "@/lib/africa-event-seo";
import { getAfricaWebinarEventByHref } from "@/lib/africa-events";
import { webinarEventJsonLd } from "@/lib/africa-event-jsonld";
import { africaRoutes } from "@/lib/africa-routes";

export const metadata = eventDetailMetadata({
  title: "RLRI Year-End Quiz 2026 | Events | RLRI Africa Programs",
  description:
    "Join the RLRI Year-End Quiz on Friday 18 December 2026: a live, festive quiz on our 2026 webinars, blogs and policy briefs. Play on your phone over Zoom. 10 winners share $360 in prizes.",
  path: africaRoutes.eventYearEndQuiz,
  image: {
    url: "/assets/dec_18/year-end-quiz-announcement.png",
    width: 1080,
    height: 1350,
    alt: "RLRI Year-End Quiz 2026: Ready to play? Friday 18 December, live on Zoom.",
  },
});

export default function AfricaEventYearEndQuizRoute() {
  const event = getAfricaWebinarEventByHref(africaRoutes.eventYearEndQuiz);
  return (
    <>
      {event ? <JsonLd data={webinarEventJsonLd(event)} /> : null}
      <AfricaEventYearEndQuizPage />
    </>
  );
}
