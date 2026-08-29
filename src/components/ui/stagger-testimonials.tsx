"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    testimonial: "AI Yathra broke my brain in 48 Hours. If you're curious about AI but don't know where to start, I highly recommend keeping an eye out for their next event.",
    name: "Rahima SV",
    program: "AI Yathra 2.0",
  },
  {
    testimonial: "What genuinely stood out to me was the mindset of the Elyst AI team, making sure people actually understand how to use them in both their personal and professional lives.",
    name: "Shaheen Raheem",
    program: "Elyst AI Circle",
  },
  {
    testimonial: "He loved creating his own superhero image and even built a simple website using Lovable. Overall, it's a great program that encourages kids to actually build things with AI.",
    name: "Reshmi",
    program: "AI for Juniors Parent",
  },
  {
    testimonial: "That was a really engaging and insightful session, Nihal. I picked up quite a few valuable takeaways. Looking forward to attending more sessions and courses from your team.",
    name: "Basila Fathima",
    program: "Elyst AI Circle",
  },
  {
    testimonial: "Shirin and Nihal didn't just teach Gen AI, automations & AI tools. You guided us how to think, how to approach learning, it didn't feel like a webinar at all.",
    name: "Rohit P",
    program: "AI Yathra",
  },
  {
    testimonial: "I think my son got an idea about the language of future. Prompt Creation, web design using AI are so interesting for students, they can use this type of tools in many situations.",
    name: "Anusha",
    program: "AI for Juniors Parent",
  },
  {
    testimonial: "It was such a great session, where we could clarify all the doubts and learn new things and unlearn old ones.",
    name: "Shiju Roy",
    program: "Elyst AI Circle",
  },
  {
    testimonial: "The hands on approach of showing each things practically, showing how each tool actually works, made the sessions very effective. Looking forward to what's next.",
    name: "Muhammed Sinan B",
    program: "AI Yathra",
  },
  {
    testimonial: "Thank you Elyst AI for your guidance to understand the basics of AI. Prompt Creation, web design using AI are so interesting for basic students. They can use this type of tools in many situations.",
    name: "Parent",
    program: "AI for Juniors",
  },
  {
    testimonial: "The session made Claude feel much easier to explore and actually use in day-to-day work. And Nihal Anas, you did an amazing job taking us through each part patiently.",
    name: "Adeela Thasneem",
    program: "Elyst AI Circle",
  },
  {
    testimonial: "Big shoutout to Nihal Anas and Fathima Shirin from Elyst AI. Your passion to deliver value was obvious throughout the journey. Expecting more sessions like this!",
    name: "Muhammed Rasil N",
    program: "AI Yathra",
  },
] as const;

type Testimonial = (typeof testimonials)[number];

function wrapIndex(index: number) {
  return (index + testimonials.length) % testimonials.length;
}

function TestimonialPreview({
  testimonial,
  index,
  onSelect,
}: {
  testimonial: Testimonial;
  index: number;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="group flex min-h-32 flex-1 flex-col justify-between rounded-card border border-border bg-bg p-5 text-left transition-[border-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      aria-label={`Show testimonial from ${testimonial.name}`}
    >
      <span className="flex items-center justify-between gap-4 font-display text-[length:var(--text-micro)] font-bold uppercase tracking-[var(--tracking-label)] text-fg-3">
        <span>{testimonial.program}</span>
        <span>0{index + 1}</span>
      </span>
      <p className="mt-5 line-clamp-2 text-fg-2" style={{ fontSize: "var(--text-small)", lineHeight: 1.4 }}>
        &ldquo;{testimonial.testimonial}&rdquo;
      </p>
      <span className="mt-4 font-display text-[length:var(--text-small)] font-bold text-fg">
        {testimonial.name}
      </span>
    </button>
  );
}

export function StaggerTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = testimonials[activeIndex];
  const previewIndexes = [wrapIndex(activeIndex + 1), wrapIndex(activeIndex + 2)];

  const move = (step: number) => {
    setActiveIndex((current) => wrapIndex(current + step));
  };

  return (
    <section aria-label="Training testimonials" className="mx-auto max-w-7xl px-[var(--section-px)]">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]">
        <article className="flex min-h-[24rem] flex-col justify-between overflow-hidden rounded-card bg-surface-dark p-7 text-fg-on-dark sm:p-10">
          <div>
            <div className="flex items-start justify-between gap-6">
              <span className="font-display text-[length:var(--text-micro)] font-bold uppercase tracking-[var(--tracking-label)] text-fg-muted-dark">
                {String(activeIndex + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
              </span>
              <span aria-hidden className="font-display text-6xl leading-[0.7] text-green">
                &ldquo;
              </span>
            </div>
            <blockquote
              key={activeIndex}
              aria-live="polite"
              className="mt-10 max-w-3xl font-display font-semibold tracking-[var(--tracking-display)] text-fg-on-dark"
              style={{ fontSize: "clamp(1.35rem, 2.4vw, 2.15rem)", lineHeight: 1.18 }}
            >
              &ldquo;{active.testimonial}&rdquo;
            </blockquote>
          </div>

          <footer className="mt-10 border-t border-white/10 pt-5">
            <p className="font-display font-bold" style={{ fontSize: "var(--text-small)" }}>
              {active.name}
            </p>
            <p className="mt-1 text-fg-muted-dark" style={{ fontSize: "var(--text-small)" }}>
              {active.program}
            </p>
          </footer>
        </article>

        <div className="flex min-h-[24rem] flex-col gap-3">
          {previewIndexes.map((index) => (
            <TestimonialPreview
              key={index}
              testimonial={testimonials[index]}
              index={index}
              onSelect={() => setActiveIndex(index)}
            />
          ))}

          <div className="mt-auto flex items-center justify-between gap-4 pt-2">
            <span className="font-display text-[length:var(--text-micro)] font-bold uppercase tracking-[var(--tracking-label)] text-fg-3">
              From the room
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => move(-1)}
                className="flex size-11 items-center justify-center rounded-md border border-border bg-bg text-fg transition-[background-color,color,border-color] duration-150 hover:border-emerald hover:bg-emerald hover:text-fg-on-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2"
                aria-label="Previous testimonial"
              >
                <ChevronLeft aria-hidden className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                className="flex size-11 items-center justify-center rounded-md border border-border bg-bg text-fg transition-[background-color,color,border-color] duration-150 hover:border-emerald hover:bg-emerald hover:text-fg-on-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2"
                aria-label="Next testimonial"
              >
                <ChevronRight aria-hidden className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
