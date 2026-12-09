import { AfricaEventWaterSanitationPage } from "@/components/africa/AfricaEventWaterSanitationPage";
import { JsonLd } from "@/components/JsonLd";
import { eventDetailMetadata } from "@/lib/africa-event-seo";
import { getAfricaWebinarEventByHref } from "@/lib/africa-events";
import { webinarEventJsonLd } from "@/lib/africa-event-jsonld";
import { africaRoutes } from "@/lib/africa-routes";

export const metadata = eventDetailMetadata({
  title: "Assuring Sustainable Water Availability and Safe Sanitation Systems in Africa | Events | RLRI Africa Programs",
  description:
    "Pan-African webinar on assuring sustainable water availability and safe sanitation systems in Africa—WASH governance, sustainable sanitation infrastructure, and policy frameworks aligned with African Union Agenda 2063, with cross-country experiences from Cameroon, Ethiopia, Kenya, and Zimbabwe.",
  path: africaRoutes.eventWaterSanitation,
});

export default function AfricaEventWaterSanitationRoute() {
  const event = getAfricaWebinarEventByHref(africaRoutes.eventWaterSanitation);
  return (
    <>
      {event ? <JsonLd data={webinarEventJsonLd(event)} /> : null}
      <AfricaEventWaterSanitationPage />
    </>
  );
}
