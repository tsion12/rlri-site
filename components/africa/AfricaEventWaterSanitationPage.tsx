import Image from "next/image";
import Link from "next/link";
import { africaRoutes } from "@/lib/africa-routes";
import { WebinarProgramSupportLine } from "@/components/africa/WebinarProgramSupportLine";

const RECORDING_HREF = "https://youtu.be/IIorkFDsOZ0";
const RECORDING_EMBED_HREF = "https://www.youtube.com/embed/IIorkFDsOZ0";

const SPEAKERS = [
  {
    name: "Oru Allens Agbor",
    role: "Speaker",
    photo: "/assets/feb_27/oru-allens-agbor.png",
    bio: "Oru Allens Agbor is a policy researcher and development analyst with the African Forum and Network on Debt and Development (AFRODAD), based in Cameroon. His work focuses on the Sustainable Development Goals — particularly SDGs 11, 13, and 17 — alongside climate finance, debt management, and policy advocacy across Africa, together with research mentorship and youth activism. He holds a BA in Political Science and an MA in Political Economy from the University of Buea.",
  },
  {
    name: "Elizabeth Wambui Mwangi",
    role: "Speaker",
    photo: "/assets/feb_27/elizabeth-wambui-mwangi.png",
    bio: "Elizabeth Wambui Mwangi is the Co-founder and Program Director of WASHVoice Africa in Kenya, with over 21 years of experience in water, sanitation, and hygiene (WASH). Her work centres on WASH systems, community development, and leadership and empowerment. She holds an MSc in Sanitation from the IHE Delft Institute for Water Education.",
  },
] as const;

export function AfricaEventWaterSanitationPage() {
  return (
    <>
      <section className="border-b border-zinc-200/80 bg-white py-16 dark:border-zinc-800 dark:bg-zinc-950 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-teal-700 dark:text-teal-400">
            Webinar Series | Real Life Research Institute
          </p>
          <h1 className="mt-4 max-w-5xl text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl lg:text-5xl">
            Assuring Sustainable Water Availability and Safe Sanitation Systems in Africa
          </h1>
          <p className="mt-3 max-w-4xl text-lg font-medium italic text-zinc-500 dark:text-zinc-400">
            What Is Working, What Isn&apos;t, and Why?
          </p>
          <p className="mt-5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Online webinar | Friday, February 27, 2026
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            9:00 AM – 10:30 AM (Ottawa, EST) · Pan-African session
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={RECORDING_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-teal-700 px-6 text-sm font-semibold text-white transition hover:bg-teal-600"
            >
              Watch recording
            </a>
            <Link
              href={africaRoutes.events}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-zinc-200 bg-white px-6 text-sm font-semibold text-zinc-800 transition hover:border-teal-700/40 hover:text-teal-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600"
            >
              Back to events
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200/80 bg-zinc-50 py-12 dark:border-zinc-800 dark:bg-zinc-950 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Webinar recording</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Watch the full session from Friday, February 27, 2026.
          </p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-950 shadow-sm dark:border-zinc-800">
            <iframe
              className="aspect-video w-full"
              src={RECORDING_EMBED_HREF}
              title="Assuring Sustainable Water Availability and Safe Sanitation Systems in Africa — webinar recording"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200/80 bg-white py-16 dark:border-zinc-800 dark:bg-zinc-950 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Webinar overview</h2>

          <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            The 39th Ordinary Session of the African Union Assembly of Heads of State and Government, held in
            Addis Ababa, Ethiopia from 11–15 February 2026, convened under the theme &ldquo;Assuring Sustainable
            Water Availability and Safe Sanitation Systems to Achieve the Goals of Agenda 2063.&rdquo; Building on
            that moment, this Pan-African webinar brought the conversation to young people, researchers, and
            practitioners working on water and sanitation across the continent.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            The session examined cross-country experiences — drawing on Cameroon, Ethiopia, Kenya, and Zimbabwe —
            to uncover what is working, what isn&apos;t, and why, and to discuss practical pathways toward
            equitable and sustainable water and sanitation systems. It brought together researchers, policy
            practitioners, and development stakeholders to discuss the governance, sustainability, and financing
            challenges affecting water availability and sanitation systems across Africa.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Speakers explored water governance and institutional coordination, sustainable sanitation
            infrastructure, policy frameworks aligned with African Union Agenda 2063, and the implementation
            challenges and opportunities facing Water, Sanitation, and Hygiene (WASH) systems in different African
            countries.
          </p>
        </div>
      </section>

      <section className="border-b border-zinc-200/80 bg-zinc-50 py-16 dark:border-zinc-800 dark:bg-zinc-950 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Key webinar focus &amp; objectives
          </h2>

          <h3 className="mt-6 text-base font-semibold text-zinc-900 dark:text-zinc-50">Core focus</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            How African countries can assure sustainable water availability and safe sanitation systems — the
            governance, infrastructure, and financing choices that determine whether WASH services reach
            communities equitably.
          </p>

          <h3 className="mt-6 text-base font-semibold text-zinc-900 dark:text-zinc-50">Expected outcomes</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            A clearer, cross-country picture of what is working and what isn&apos;t in WASH delivery, and
            practical pathways for aligning national water and sanitation systems with the goals of African Union
            Agenda 2063.
          </p>

          <h3 className="mt-6 text-base font-semibold text-zinc-900 dark:text-zinc-50">Target audience</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            WASH researchers and practitioners, water and sanitation policymakers, development stakeholders, youth
            advocates, and anyone working on sustainable water and sanitation systems in Africa.
          </p>

          <WebinarProgramSupportLine program="05" className="mt-8" />
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-zinc-950 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Speakers</h2>
          <ul className="mt-8 space-y-8">
            {SPEAKERS.map((person) => (
              <li key={person.name}>
                <article className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 md:flex md:gap-8">
                  <div className="relative aspect-4/3 w-full shrink-0 md:aspect-auto md:h-full md:min-h-64 md:w-72 md:self-stretch">
                    <Image
                      src={person.photo}
                      alt={person.name}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 288px"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-400">
                      {person.role}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                      {person.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{person.bio}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
