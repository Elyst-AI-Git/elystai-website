import { Building2, HeartPulse, Truck, type LucideIcon } from "lucide-react";
import { SectionMark } from "@/components/ui/section-mark";
import { VisualCard } from "@/components/ui/visual-card";

type Vertical = {
  name: string;
  icon: LucideIcon;
  description: string;
  tags: string[];
};

const verticals: Vertical[] = [
  {
    name: "Real estate",
    icon: Building2,
    description:
      "Enquiries arrive across WhatsApp, portals, Instagram DMs, and email. We clarify the first response and the follow-up path before leads go cold.",
    tags: ["Lead qualification", "WhatsApp intake", "Follow-up automation"],
  },
  {
    name: "Freight forwarding and logistics",
    icon: Truck,
    description:
      "RFQs arrive with missing details across email and messaging. We structure intake and checks so the team knows what is ready to quote.",
    tags: ["RFQ intake", "Quote preparation", "Missing-detail checks"],
  },
  {
    name: "Healthcare and appointment-led services",
    icon: HeartPulse,
    description:
      "Appointment enquiries need quick, consistent triage. We shape the first response and follow-up around the tools the team already uses.",
    tags: ["Enquiry triage", "Booking automation", "Patient follow-up"],
  },
];

function CapabilityTag({ children }: { children: string }) {
  return (
    <span className="rounded-full border border-border bg-surface-muted px-3 py-1.5 text-fg-3" style={{ fontSize: "var(--text-small)" }}>
      {children}
    </span>
  );
}

function VerticalCard({ vertical, index }: { vertical: Vertical; index: number }) {
  const Icon = vertical.icon;

  return (
    <VisualCard decorated={false} className="flex h-full flex-col p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex size-12 items-center justify-center rounded-md border border-border bg-surface-muted text-emerald" aria-hidden>
          <Icon className="size-6" strokeWidth={1.8} />
        </div>
        <span className="font-display text-fg-3" style={{ fontSize: "var(--text-small)", letterSpacing: "var(--tracking-label)" }}>
          0{index + 1}
        </span>
      </div>

      <h3 className="mt-8 font-display font-semibold text-fg" style={{ fontSize: "var(--text-card)", lineHeight: 1.08, letterSpacing: "var(--tracking-display)" }}>
        {vertical.name}
      </h3>
      <p className="mt-4 text-fg-2" style={{ fontSize: "var(--text-body)", lineHeight: 1.45 }}>
        {vertical.description}
      </p>

      <div className="mt-auto flex flex-wrap gap-2 pt-8" aria-label={`${vertical.name} capabilities`}>
        {vertical.tags.map((tag) => (
          <CapabilityTag key={tag}>{tag}</CapabilityTag>
        ))}
      </div>
    </VisualCard>
  );
}

const caseStudyBeats = [
  {
    label: "Situation",
    text: "An edtech business was receiving leads from several channels and losing follow-up context between the first enquiry and the next action.",
  },
  {
    label: "How leads arrived",
    text: "Online enquiries and conversations needed a clearer way to qualify and route the next action to the team.",
  },
  {
    label: "What we built",
    text: "We mapped the lead path and built a qualification and follow-up workflow around the tools already in use.",
  },
  {
    label: "What we can say",
    text: "The company later closed before a measured baseline was available. We claim the mechanism, not an outcome figure.",
  },
];

function ProcessCaseStudy() {
  return (
    <section className="bg-bg" style={{ padding: "var(--section-py) var(--section-px)" }}>
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.58fr_1.42fr] lg:gap-16">
        <div>
          <SectionMark>Process case study</SectionMark>
          <h2 className="mt-6 max-w-md text-fg" style={{ fontSize: "var(--text-h2)", lineHeight: 1.08 }}>
            How we approach a problem.
          </h2>
        </div>

        <VisualCard decorated={false} className="p-6 sm:p-8">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {caseStudyBeats.map((beat) => (
              <div key={beat.label} className="border-t border-border pt-4">
                <h3 className="font-display font-semibold uppercase text-fg-3" style={{ fontSize: "var(--text-label)", letterSpacing: "var(--tracking-label)" }}>
                  {beat.label}
                </h3>
                <p className="mt-3 text-fg-2" style={{ fontSize: "var(--text-small)", lineHeight: 1.5 }}>
                  {beat.text}
                </p>
              </div>
            ))}
          </div>
        </VisualCard>
      </div>
    </section>
  );
}

export default function ServicesFocus() {
  return (
    <>
      <section className="bg-surface-muted" style={{ padding: "var(--section-py) var(--section-px)" }}>
        <div className="mx-auto max-w-7xl">
          <SectionMark>Focus</SectionMark>
          <h2 className="mt-6 max-w-4xl text-fg" style={{ fontSize: "var(--text-h2)", lineHeight: 1.08 }}>
            Where we start.
          </h2>
          <p className="mt-4 max-w-2xl text-fg-2" style={{ fontSize: "var(--text-body)", lineHeight: 1.5 }}>
            A few examples of the repeated work we can examine together.
          </p>

          <div className="mt-10 grid items-stretch gap-4 md:grid-cols-3">
            {verticals.map((vertical, index) => (
              <VerticalCard key={vertical.name} vertical={vertical} index={index} />
            ))}
          </div>
        </div>
      </section>
      <ProcessCaseStudy />
    </>
  );
}
