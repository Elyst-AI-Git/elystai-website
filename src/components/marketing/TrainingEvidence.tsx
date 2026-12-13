import { BodyText, MarketingEyebrow } from "@/components/marketing/MarketingPrimitives";

const roomRoles = ["Design", "Export", "Finance", "Customer service", "Marketing"];
const sessionSignals = ["Real work", "Shared language", "Safe limits"];

export default function TrainingEvidence() {
  return (
    <section
      aria-labelledby="training-proof-title"
      className="bg-bg px-[var(--section-px)] py-[clamp(48px,7vw,96px)]"
    >
      <div className="mx-auto max-w-6xl overflow-hidden rounded-card bg-surface-dark text-fg-on-dark shadow-card">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-between gap-12 p-7 sm:p-10 lg:p-14">
            <div>
              <MarketingEyebrow tone="dark">Most recent training</MarketingEyebrow>
              <h2
                id="training-proof-title"
                className="mt-8 max-w-xl font-display font-bold tracking-display"
                style={{ fontSize: "clamp(2.1rem, 4.2vw, 4.4rem)", lineHeight: 1.02 }}
              >
                Built for the work in the room.
              </h2>
              <BodyText tone="dark" className="mt-7 max-w-xl">
                A full-day session for a mixed group of business roles, built around the tools and tasks they already use.
              </BodyText>
            </div>

            <div className="grid max-w-xl grid-cols-2 divide-x divide-white/15 border-y border-white/15">
              <div className="py-5 pr-5 sm:py-6 sm:pr-8">
                <strong className="block font-display text-[clamp(2rem,4vw,3.5rem)] leading-none text-green">2,000+</strong>
                <span className="mt-2 block text-[length:var(--text-small)] text-fg-muted-dark">people trained</span>
              </div>
              <div className="py-5 pl-5 sm:py-6 sm:pl-8">
                <strong className="block font-display text-[clamp(2rem,4vw,3.5rem)] leading-none text-green">50+</strong>
                <span className="mt-2 block text-[length:var(--text-small)] text-fg-muted-dark">live sessions</span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 bg-surface-dark-2 p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
            <div className="h-full rounded-[calc(var(--radius-card)-8px)] border border-white/15 bg-surface-dark px-5 py-5 sm:px-7 sm:py-7">
              <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4 text-[length:var(--text-label)] font-bold uppercase tracking-wide text-fg-muted-dark">
                <span>Session note</span>
                <span>Aug 2026</span>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <span className="eyebrow text-fg-muted-dark">Format</span>
                  <p className="mt-2 font-display text-xl text-fg-on-dark">Full day</p>
                  <p className="mt-1 text-[length:var(--text-small)] text-fg-muted-dark">Approximately 40 people</p>
                </div>
                <div>
                  <span className="eyebrow text-fg-muted-dark">The room</span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {roomRoles.map((role) => (
                      <span key={role} className="rounded-pill border border-white/15 px-3 py-1.5 text-[length:var(--text-label)] text-fg-on-dark">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <span className="eyebrow text-fg-muted-dark">Session signals</span>
                <div className="mt-4 grid gap-3">
                  {sessionSignals.map((signal, index) => (
                    <div key={signal} className="flex items-center gap-3 border-b border-white/10 pb-3 last:border-b-0 last:pb-0">
                      <span className="font-mono text-[length:var(--text-label)] text-fg-muted-dark">0{index + 1}</span>
                      <span className="text-[length:var(--text-small)] text-fg-on-dark">{signal}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-8 border-l-2 border-green pl-4 text-[length:var(--text-label)] leading-relaxed text-fg-muted-dark">
                Client identity and session image stay anonymised until permission is confirmed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
