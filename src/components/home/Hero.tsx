import MarkDither from "@/components/site/MarkDither";
import BookingButton from "@/components/marketing/BookingButton";
import { BrandButton } from "@/components/ui/brand-button";
import { CometCard } from "@/components/ui/comet-card";

const DITHER_FRONT = "#00DF82";
const DITHER_BACK = "#060D09";

export default function Hero() {
  return (
    <section style={{ padding: "clamp(40px, 5vw, 72px) var(--section-px)" }}>
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[3fr_2fr]">
        {/* Left — copy */}
        <div>
          <h1 className="home-hero-title text-fg" style={{ lineHeight: 1.08 }}>
            Don&apos;t just use AI, we <span className="hero-accent-word">change</span> how your team works with it.
          </h1>

          <p
            className="mt-5 max-w-2xl text-fg-2"
            style={{ fontSize: "var(--text-body)" }}
          >
            We understand how your company works, identify where AI can elevate
            the business, build the right AI system, and train your team to run
            it.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <BookingButton intent="identify" variant="metal" tone="emerald" preset="silver">
              Book a call
            </BookingButton>
            <BrandButton href="#how-we-work" variant="outline">
              See the process
            </BrandButton>
          </div>
        </div>

        {/* Right — mark-forming dither (desktop) */}
        <CometCard className="hidden self-stretch md:block">
          <div
            className="overflow-hidden rounded-card"
            style={{ background: DITHER_BACK, height: "480px" }}
          >
            <MarkDither colorFront={DITHER_FRONT} colorBack={DITHER_BACK} />
          </div>
        </CometCard>

        {/* Mobile band */}
        <CometCard className="md:hidden">
          <div
            className="h-[211px] overflow-hidden rounded-card"
            style={{ background: DITHER_BACK }}
          >
            <MarkDither colorFront={DITHER_FRONT} colorBack={DITHER_BACK} pixelSize={4} />
          </div>
        </CometCard>
      </div>
    </section>
  );
}
