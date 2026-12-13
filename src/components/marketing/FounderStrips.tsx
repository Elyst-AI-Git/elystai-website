import Image from "next/image";
import { MarketingEyebrow } from "@/components/marketing/MarketingPrimitives";

const founders = [
  {
    name: "Fathima Shirin P",
    role: "Co-founder and CEO",
    photo: "/images/founders/shirin-v2.webp",
    alt: "Illustrated portrait of Fathima Shirin P",
    copy: "Fathima Shirin P is Co-founder and CEO of Elyst AI. Her focus for over six years has been the same: turning AI from an abstract idea into a practical skill for people who aren't technical, from founders to functional leads across India and the Middle East. She has trained more than 2,000 people through 50+ live sessions, and now leads discovery, training, and adoption for every client Elyst works with.",
    align: "right",
  },
  {
    name: "Nihal Anas",
    role: "Co-founder and Chief AI Officer",
    photo: "/images/founders/nihal-v2.webp",
    alt: "Illustrated portrait of Nihal Anas",
    copy: "Nihal Anas is Co-founder and Chief AI Officer of Elyst AI, where he leads the entire AI transformation journey. One of the first AI engineers in Kerala, he has worked across five disciplines in AI, from machine learning and computer vision to natural language processing, generative AI and AI automations. Nihal is focused on building systems that survive handover, so a client's team can run what was built without us.",
    align: "left",
  },
];

export default function FounderStrips() {
  return (
    <section aria-labelledby="founders-title" className="bg-bg px-[var(--section-px)] py-[var(--section-py)]">
      <div className="mx-auto max-w-6xl">
        <MarketingEyebrow>People behind the work</MarketingEyebrow>
        <h2 id="founders-title" className="sr-only">Founders</h2>

        <div className="mt-10 divide-y divide-border overflow-hidden rounded-card border border-border bg-white shadow-card">
          {founders.map((founder) => {
            const imageFirst = founder.align === "left";
            return (
              <article key={founder.name} className="grid md:min-h-[28rem] md:grid-cols-2">
                <div className={`relative min-h-[20rem] overflow-hidden bg-surface-muted ${imageFirst ? "md:order-1" : "md:order-2"}`}>
                  <Image
                    src={founder.photo}
                    alt={founder.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-contain object-bottom"
                  />
                  <div className="absolute left-5 top-5 rounded-pill border border-emerald/20 bg-bg/90 px-3 py-1.5 text-[length:var(--text-label)] font-bold uppercase tracking-wide text-emerald backdrop-blur-sm">
                    {founder.role}
                  </div>
                </div>
                <div className={`flex flex-col justify-center p-7 sm:p-10 lg:p-14 ${imageFirst ? "md:order-2" : "md:order-1"}`}>
                  <MarketingEyebrow>Founder note</MarketingEyebrow>
                  <h3 className="mt-6 font-display text-[clamp(2rem,3.6vw,3.5rem)] font-bold leading-[1.02] tracking-display text-fg">{founder.name}</h3>
                  <p className="mt-6 max-w-xl text-fg-2" style={{ fontSize: "var(--text-body)", lineHeight: 1.6 }}>{founder.copy}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
