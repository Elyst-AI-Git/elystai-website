import FaqList, { type Faq } from "@/components/marketing/FaqList";
import PageHero from "@/components/marketing/PageHero";
import TrackedCta from "@/components/marketing/TrackedCta";
import {
  BodyText,
  BulletList,
  MarketingSection,
  SectionTitle,
} from "@/components/marketing/MarketingPrimitives";

const worksWhen = [
  "The workflow repeats often",
  "Someone owns the outcome",
  "You can describe what it costs you",
  "The data exists and is accessible",
  "A decision maker backs the change",
];

const doesNotWorkWhen = [
  "It starts with a tool you read about",
  "Nobody owns the workflow",
  "The outcome cannot be described",
  "The data cannot be shared lawfully",
  "High risk decisions with no human review",
];

const auditLooksAt = [
  "How often the workflow runs",
  "Who touches it and where it stalls",
  "What data exists and how clean it is",
  "What it costs in time and errors",
  "What you have already tried",
];

const auditGets = [
  "A map of the workflow today",
  "The one opportunity worth doing first",
  "Risks and data readiness",
  "A success measure and a next step",
];

const buildItems = [
  "Scoping and architecture",
  "Prototype and testing",
  "Integration with approved tools",
  "Human review and exception paths",
  "Deployment and documentation",
];

const handoverItems = [
  "Training for the people who use it",
  "A runbook and a named owner",
  "Known limits and an escalation path",
  "Transfer of accounts and access",
  "An agreed support period",
];

const workingTogether = [
  "We bring discovery, build, training, documentation",
  "You bring a decision owner and workflow access",
  "Scope changes are written down",
  "Credentials go through secure channels, never email",
  "No outcome is promised before testing",
];

const serviceFaqs: Faq[] = [
  { question: "How long does it take?", answer: "It depends on the workflow. We commit to timelines after the audit, not before." },
  { question: "What data access do you need?", answer: "Only what the workflow requires, agreed in writing first." },
  { question: "What if AI is not the answer?", answer: "We say so, and tell you what would help instead." },
  { question: "Who owns it afterwards?", answer: "You do. Accounts and admin transfer at handover." },
  { question: "What support is included?", answer: "An agreed period, defined in the proposal." },
  { question: "How is it priced?", answer: "Per project, paid in phases. Never one upfront sum." },
];

export default function ServicesPage() {
  return (
    <main id="main" className="flex-1 pt-24">
      <PageHero
        eyebrow="AI workflow services"
        title="From a workflow problem to a system your team owns."
        description="One engagement covering discovery, build, and handover."
        cta={{ label: "Book an audit call", intent: "audit" }}
      />

      <MarketingSection tone="muted">
        <SectionTitle>Is this for you?</SectionTitle>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="card p-7 md:p-9">
            <h3 className="font-display text-fg" style={{ fontSize: "var(--text-h3)" }}>Works when</h3>
            <BulletList items={worksWhen} className="mt-6" />
          </article>
          <article className="card border border-border p-7 shadow-none md:p-9">
            <h3 className="font-display text-fg" style={{ fontSize: "var(--text-h3)" }}>Does not work when</h3>
            <BulletList items={doesNotWorkWhen} className="mt-6" />
          </article>
        </div>
      </MarketingSection>

      <MarketingSection id="audit">
        <SectionTitle>1. Audit</SectionTitle>
        <BodyText className="mt-8 max-w-4xl">We work out what is worth building, before anything gets built.</BodyText>
        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="font-display text-fg" style={{ fontSize: "var(--text-h3)" }}>We look at</h3>
            <BulletList items={auditLooksAt} className="mt-6" />
          </div>
          <div>
            <h3 className="font-display text-fg" style={{ fontSize: "var(--text-h3)" }}>You get</h3>
            <BulletList items={auditGets} className="mt-6" />
          </div>
        </div>
        <BodyText className="mt-10 max-w-4xl">Not every audit ends in a build. Sometimes the answer is a process fix.</BodyText>
      </MarketingSection>

      <MarketingSection id="build" tone="muted">
        <SectionTitle>2. Build</SectionTitle>
        <BodyText className="mt-8 max-w-4xl">We build the chosen system around the tools you already run.</BodyText>
        <BulletList items={buildItems} className="mt-10 max-w-4xl" />
        <BodyText className="mt-10 max-w-4xl"><strong className="font-display text-fg">Every proposal defines</strong> scope, exclusions, milestones, how success is measured, and a phased payment schedule.</BodyText>
      </MarketingSection>

      <MarketingSection id="handover" tone="dark">
        <SectionTitle tone="dark">3. Handover</SectionTitle>
        <BodyText tone="dark" className="mt-8 max-w-4xl">The part most AI projects skip.</BodyText>
        <BulletList items={handoverItems} tone="dark" className="mt-10 max-w-4xl" />
        <BodyText tone="dark" className="mt-10 max-w-4xl">Most AI work stops at a working demo. The difference is whether your team can still run it six months later.</BodyText>
      </MarketingSection>

      <MarketingSection>
        <SectionTitle>How we work together.</SectionTitle>
        <BulletList items={workingTogether} className="mt-10 max-w-4xl" />
      </MarketingSection>

      <FaqList faqs={serviceFaqs} />

      <MarketingSection>
        <div className="mx-auto max-w-4xl text-center">
          <SectionTitle>Bring us one workflow that is not working.</SectionTitle>
          <div className="mt-8"><TrackedCta label="Book an audit call" intent="audit" /></div>
        </div>
      </MarketingSection>
    </main>
  );
}
