import Image from "next/image";
import { MarketingEyebrow, SectionTitle } from "@/components/marketing/MarketingPrimitives";

const programs = [
  {
    name: "Elyst AI Circle",
    detail: "A paid WhatsApp community for professionals applying AI to their actual work.",
    image: "/images/programs/circle.png",
    alt: "Elyst AI Circle artwork",
    status: "Current",
  },
  {
    name: "AI for Work",
    detail: "A two-week live cohort for professionals building practical AI habits.",
    image: "/images/programs/ai-for-work.jpg",
    alt: "AI for Work programme artwork",
    status: "Run previously",
  },
  {
    name: "AI Yathra",
    detail: "A three-day AI journey for people finding their starting point.",
    image: "/images/programs/ai-yathra.png",
    alt: "AI Yathra programme artwork",
    status: "Run previously",
  },
  {
    name: "AI for Juniors",
    detail: "An applied introduction to AI for class 5 to 10 students.",
    image: "/images/programs/ai-junior.png",
    alt: "AI for Juniors programme artwork",
    status: "Run previously",
  },
];

export default function ProgramArchive() {
  return (
    <section aria-labelledby="programs-title" className="bg-bg px-[var(--section-px)] py-[var(--section-py)]">
      <div className="mx-auto max-w-6xl">
        <MarketingEyebrow>Programs</MarketingEyebrow>
        <div className="mt-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionTitle className="max-w-2xl">
            <span id="programs-title">Programs we have run.</span>
          </SectionTitle>
          <p className="max-w-sm text-fg-2" style={{ fontSize: "var(--text-body)", lineHeight: 1.55 }}>
            Different formats, one standard: make AI useful in the work people already do.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program) => (
            <article key={program.name} className="group flex h-full flex-col overflow-hidden rounded-card border border-border bg-white shadow-card transition-shadow duration-200 hover:shadow-card-hover">
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted p-3">
                <Image
                  src={program.image}
                  alt={program.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-bold tracking-display text-fg">{program.name}</h3>
                  <span className="shrink-0 rounded-pill border border-border px-2.5 py-1 text-[length:var(--text-label)] font-bold text-fg-3">{program.status}</span>
                </div>
                <p className="mt-4 text-fg-2" style={{ fontSize: "var(--text-small)", lineHeight: 1.55 }}>{program.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
