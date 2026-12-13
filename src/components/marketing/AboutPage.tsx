import PageHero from "@/components/marketing/PageHero";
import TrackedCta from "@/components/marketing/TrackedCta";
import FounderStrips from "@/components/marketing/FounderStrips";
import { BodyText, MarketingEyebrow, MarketingSection, SectionTitle } from "@/components/marketing/MarketingPrimitives";

export default function AboutPage() {
  return (
    <main id="main" className="flex-1 pt-24">
      <PageHero
        eyebrow="About Elyst AI"
        title="Your AI partner."
        description="The hard part of AI is not opening another tool. It is choosing what to change, fitting it into how the business already runs, and getting people to actually use it. That is the part we do."
      />

      <FounderStrips />

      <MarketingSection tone="dark">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <MarketingEyebrow tone="dark">Company</MarketingEyebrow>
            <SectionTitle tone="dark" className="mt-7">Why Elyst exists.</SectionTitle>
          </div>
          <div>
            <BodyText tone="dark" className="max-w-4xl">
              Elyst AI exists because most AI projects stop at a demo. We start by understanding how a business actually runs, not by pitching a tool. We make the trade-offs visible before anything gets built, so every decision is made with open eyes rather than in the dark. What we hand back is not a black box someone has to maintain forever, but a working system, fully explained, that keeps running.
            </BodyText>
            <div className="mt-10 grid gap-3 border-t border-white/15 pt-6 sm:grid-cols-3">
              {["Understand the work", "Make trade-offs visible", "Leave a working system"].map((item) => (
                <p key={item} className="font-display text-lg font-bold leading-tight tracking-display text-fg-on-dark">{item}</p>
              ))}
            </div>
          </div>
        </div>
      </MarketingSection>

      <MarketingSection>
        <div className="mx-auto max-w-4xl text-center">
          <MarketingEyebrow>Next step</MarketingEyebrow>
          <SectionTitle className="mt-7">Bring us the work that needs changing.</SectionTitle>
          <div className="mt-8"><TrackedCta label="Book an audit call" intent="audit" /></div>
        </div>
      </MarketingSection>
    </main>
  );
}
