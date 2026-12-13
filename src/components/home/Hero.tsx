"use client";

import MarkDither from "@/components/site/MarkDither";
import TrackedCta from "@/components/marketing/TrackedCta";
import { BrandButton } from "@/components/ui/brand-button";
import { CometCard } from "@/components/ui/comet-card";
import { SectionMark } from "@/components/ui/section-mark";

export default function Hero() {
  return (
    <section style={{ padding: "clamp(40px, 5vw, 72px) var(--section-px)" }}>
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[3fr_2fr]">
        <div>
          <SectionMark>Practical AI implementation for growing teams</SectionMark>
          <h1 className="mt-6 text-fg" style={{ fontSize: "var(--text-hero)", lineHeight: 1.08 }}>
            We find the work worth improving, build the AI system for it, and train your team to run it.
          </h1>
          <p className="mt-5 max-w-md text-fg-2 md:max-w-none" style={{ fontSize: "calc(var(--text-body) + 2px)", lineHeight: 1.5 }}>
            Most businesses buy AI tools. Very few change how the work actually happens.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <TrackedCta label="Book an audit call" intent="audit" tone="green" />
            <BrandButton href="/services" variant="outline">
              <span style={{ fontSize: "calc(var(--text-small) + 2px)" }}>See how we work</span>
            </BrandButton>
          </div>
        </div>

        <CometCard className="hidden self-stretch md:block">
          <div className="overflow-hidden rounded-card" style={{ background: "#F5F8F6", height: "480px" }}>
            <MarkDither colorFront="#03624C" colorBack="#F5F8F6" />
          </div>
        </CometCard>

        <CometCard className="md:hidden">
          <div className="h-[211px] overflow-hidden rounded-card" style={{ background: "#F5F8F6" }}>
            <MarkDither colorFront="#03624C" colorBack="#F5F8F6" pixelSize={4} />
          </div>
        </CometCard>
      </div>
    </section>
  );
}
