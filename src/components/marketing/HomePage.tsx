import Link from "next/link";
import FinalCta from "@/components/home/FinalCta";
import Hero from "@/components/home/Hero";
import FaqList, { type Faq } from "@/components/marketing/FaqList";
import TeamSection from "@/components/marketing/TeamSection";
import {
  BodyText,
  BulletList,
  LocalPreviewOnly,
  MarketingSection,
  NeedsPlaceholder,
  NumberedItem,
  SectionTitle,
  TextLink,
} from "@/components/marketing/MarketingPrimitives";

const situations = [
  "The same information copied between tools every week",
  "Follow ups that depend on one person remembering",
  "Reports that take hours to build and minutes to read",
  "Staff searching for answers that already exist",
  "Requests waiting because nobody triages them",
  "A pilot that worked once and never became routine",
];

const principles = [
  <><strong className="font-display text-fg">Work before tools.</strong> The workflow decides the solution.</>,
  <><strong className="font-display text-fg">Smallest useful build.</strong> Bounded enough to test.</>,
  <><strong className="font-display text-fg">Human ownership.</strong> A named person stays responsible.</>,
  <><strong className="font-display text-fg">Clear safeguards.</strong> Errors and fallbacks are in scope.</>,
  <><strong className="font-display text-fg">Documented handover.</strong> Your team runs it without us.</>,
];

const homeFaqs: Faq[] = [
  {
    question: "What happens on an audit call?",
    answer: "We go through the workflow, where it breaks, and who owns it. If there is no fit, we say so on the call.",
  },
  {
    question: "Do you start by recommending tools?",
    answer: "No. We look at the work first, then decide if a tool is even the answer.",
  },
  {
    question: "Can you work with our existing software?",
    answer: "Usually. We check access and integration limits during scoping.",
  },
  {
    question: "Do you advise, or build?",
    answer: "Both. Some audits conclude we should not build anything, and we tell you that.",
  },
  {
    question: "Will our team be able to run it?",
    answer: "That is what handover is for. Training and documentation are part of the project.",
  },
  {
    question: "What does it cost?",
    answer: "It depends on scope and risk. Projects are priced per project and paid in phases.",
  },
];

export default function HomePage() {
  return (
    <main id="main" className="flex-1 pt-24">
      <Hero />

      <MarketingSection tone="muted">
        <div className="max-w-5xl space-y-5">
          <SectionTitle>You bought the subscriptions.</SectionTitle>
          <SectionTitle>Someone on the team is good with ChatGPT.</SectionTitle>
          <SectionTitle>Months later, the work has not changed.</SectionTitle>
        </div>
        <div className="mt-16 max-w-4xl">
          <h3 className="font-display text-fg" style={{ fontSize: "var(--text-h3)" }}>Sound familiar?</h3>
          <BulletList items={situations} className="mt-7" />
        </div>
      </MarketingSection>

      <MarketingSection>
        <SectionTitle>Three steps. Then we leave.</SectionTitle>
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          <Link href="/services#audit" className="block rounded-card focus:outline-none focus:ring-2 focus:ring-emerald">
            <NumberedItem number="1" title="Audit">
              <p>We map how your team works now and find the one thing worth fixing first.</p>
            </NumberedItem>
          </Link>
          <Link href="/services#build" className="block rounded-card focus:outline-none focus:ring-2 focus:ring-emerald">
            <NumberedItem number="2" title="Build">
              <p>We build it around the tools and process you already have.</p>
            </NumberedItem>
          </Link>
          <Link href="/services#handover" className="block rounded-card focus:outline-none focus:ring-2 focus:ring-emerald">
            <NumberedItem number="3" title="Handover">
              <p>We train your team, document it, and step back. You own it.</p>
            </NumberedItem>
          </Link>
        </div>
        <div className="mt-12 text-center">
          <TextLink href="/services">See how we work</TextLink>
        </div>
      </MarketingSection>

      <MarketingSection tone="muted">
        <SectionTitle>Built to work after we leave.</SectionTitle>
        <BulletList items={principles} className="mt-10 grid gap-x-12 gap-y-3 md:grid-cols-2 md:space-y-0" />
      </MarketingSection>

      <MarketingSection>
        <SectionTitle>Evidence before promises.</SectionTitle>
        <BodyText className="mt-8 max-w-4xl"><strong className="font-display text-fg">50+ companies.</strong> We have asked them all how they actually use AI. The same gap keeps showing up.</BodyText>
        <LocalPreviewOnly>
          <div className="mt-8 grid gap-5 max-w-4xl">
            <NeedsPlaceholder>[NEEDS: confirm the number is defensible.]</NeedsPlaceholder>
            <NeedsPlaceholder>[NEEDS: Aug 18 training session. Client name with permission or anonymised, date, audience, participant count, format, one permissioned quote.]</NeedsPlaceholder>
            <NeedsPlaceholder>[NEEDS: one sanitised audit output. Highest value asset on this page. Produce it from the first audit.]</NeedsPlaceholder>
          </div>
        </LocalPreviewOnly>
      </MarketingSection>

      <section className="bg-surface-muted px-[var(--section-px)] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-fg" style={{ fontSize: "var(--text-h3)" }}>Need to train a team first?</h2>
            <BodyText className="mt-2 max-w-3xl">We run practical AI sessions for companies and institutions.</BodyText>
          </div>
          <TextLink href="/training" className="shrink-0">Explore Training</TextLink>
        </div>
      </section>

      <TeamSection />
      <FaqList faqs={homeFaqs} />
      <FinalCta />
    </main>
  );
}
