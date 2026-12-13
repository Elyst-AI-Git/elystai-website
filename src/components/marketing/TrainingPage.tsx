import FaqList, { type Faq } from "@/components/marketing/FaqList";
import PageHero from "@/components/marketing/PageHero";
import ProgramArchive from "@/components/marketing/ProgramArchive";
import TrackedCta from "@/components/marketing/TrackedCta";
import TrainingEvidence from "@/components/marketing/TrainingEvidence";
import {
  BodyText,
  MarketingEyebrow,
  MarketingSection,
  SectionTitle,
} from "@/components/marketing/MarketingPrimitives";

const audiences = [
  "Companies rolling out AI tools to a team",
  "Departments needing role specific workflows",
  "Leaders who want a shared vocabulary first",
  "Colleges running applied sessions",
];

const outcomes = [
  { title: "A clearer view", body: "A realistic view of what AI can and cannot do." },
  { title: "Better habits", body: "Better habits with the tools you already pay for." },
  { title: "Real workflows", body: "Role specific workflows practised in the room." },
];

const formats = [
  "Leadership briefing",
  "Role specific workshop",
  "Half day or full day session",
  "Multi session program",
  "Institutional session",
];

const modules = [
  "AI foundations for business work",
  "Prompting as task design",
  "Research, drafting, and review workflows",
  "Safe use of company information",
  "Human review and error handling",
  "From experimenting to team adoption",
];

const trainingFaqs: Faq[] = [
  { question: "Can it be customised?", answer: "Yes. That happens before we design anything." },
  { question: "Can you use our tools?", answer: "Yes, and we prefer it." },
  { question: "How many people?", answer: "Confirmed in the proposal, based on format." },
  { question: "Suitable for beginners?", answer: "Yes. Sessions are built around the room." },
  { question: "On site or remote?", answer: "Both." },
  { question: "What do you need from us?", answer: "Real work examples and your tool list." },
];

export default function TrainingPage() {
  return (
    <main id="main" className="flex-1 pt-24">
      <PageHero
        eyebrow="Corporate and institutional training"
        title="AI training built around the work your team already does."
        description="We build a training session around your roles, your tools, and the work your team actually does."
        cta={{ label: "Plan a team session", intent: "training" }}
      />

      <TrainingEvidence />

      <MarketingSection tone="muted">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <MarketingEyebrow>Audience</MarketingEyebrow>
            <SectionTitle className="mt-7">Who it is for.</SectionTitle>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {audiences.map((audience, index) => (
              <div key={audience} className="flex min-h-28 flex-col justify-between rounded-card border border-border bg-white p-5 shadow-card">
                <span className="font-mono text-[length:var(--text-label)] text-emerald">0{index + 1}</span>
                <p className="mt-8 font-display text-xl font-bold leading-tight tracking-display text-fg">{audience}</p>
              </div>
            ))}
          </div>
        </div>
      </MarketingSection>

      <MarketingSection>
        <MarketingEyebrow>Method</MarketingEyebrow>
        <SectionTitle className="mt-7">How we build your session.</SectionTitle>
        <div className="mt-12 grid gap-px overflow-hidden rounded-card border border-border bg-border md:grid-cols-4">
          {[
            ["1", "Discover", "We learn the roles, the tools, and the tasks that matter."],
            ["2", "Design", "A small set of concepts and tailor made hands-on exercises."],
            ["3", "Deliver", "Practice on real work, with a clear view of what AI can do."],
            ["4", "Continue", "Leave with resources, feedback, and what to do next."],
          ].map(([number, title, body]) => (
            <article key={number} className="flex min-h-64 flex-col justify-between bg-white p-6 sm:p-7">
              <span className="font-display text-4xl font-bold leading-none text-emerald">{number}</span>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-display text-fg">{title}</h3>
                <p className="mt-4 text-fg-2" style={{ fontSize: "var(--text-small)", lineHeight: 1.55 }}>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </MarketingSection>

      <MarketingSection tone="dark">
        <MarketingEyebrow tone="dark">Takeaways</MarketingEyebrow>
        <SectionTitle tone="dark" className="mt-7">What your team walks out with.</SectionTitle>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {outcomes.map((outcome) => (
            <article key={outcome.title} className="rounded-card border border-white/15 bg-surface-dark-2 p-6 sm:p-7">
              <span className="block h-2 w-2 rounded-full bg-green" aria-hidden />
              <h3 className="mt-12 font-display text-2xl font-bold tracking-display text-fg-on-dark">{outcome.title}</h3>
              <p className="mt-4 text-fg-muted-dark" style={{ fontSize: "var(--text-small)", lineHeight: 1.55 }}>{outcome.body}</p>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-12 max-w-3xl text-center font-display text-[clamp(1.5rem,3vw,2.4rem)] font-bold leading-tight tracking-display text-fg-on-dark">
          Anyone promising you a percentage after one session is guessing.
        </p>
      </MarketingSection>

      <MarketingSection tone="muted">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <MarketingEyebrow>Formats</MarketingEyebrow>
            <SectionTitle className="mt-7">A format that fits the room.</SectionTitle>
            <div className="mt-8 divide-y divide-border rounded-card border border-border bg-white px-5 shadow-card">
              {formats.map((format) => (
                <p key={format} className="py-4 font-display text-lg font-bold tracking-display text-fg">{format}</p>
              ))}
            </div>
          </div>
          <div>
            <MarketingEyebrow>Modules</MarketingEyebrow>
            <SectionTitle className="mt-7">Start with the work, then choose the depth.</SectionTitle>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {modules.map((module) => (
                <p key={module} className="rounded-card border border-border bg-bg p-4 text-fg-2" style={{ fontSize: "var(--text-small)", lineHeight: 1.45 }}>{module}</p>
              ))}
            </div>
          </div>
        </div>
        <BodyText className="mt-10">Duration, participant limits, and travel are confirmed in the proposal.</BodyText>
      </MarketingSection>

      <ProgramArchive />
      <FaqList faqs={trainingFaqs} />

      <MarketingSection>
        <div className="mx-auto max-w-4xl text-center">
          <MarketingEyebrow>Next step</MarketingEyebrow>
          <SectionTitle className="mt-7">Tell us what your team is stuck on.</SectionTitle>
          <BodyText className="mx-auto mt-6 max-w-2xl">We will build the session around the roles, tools, and real work in front of you.</BodyText>
          <div className="mt-8"><TrackedCta label="Plan a team session" intent="training" /></div>
        </div>
      </MarketingSection>
    </main>
  );
}
