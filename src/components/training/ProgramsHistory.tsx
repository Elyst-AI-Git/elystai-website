import Image from "next/image";
import Link from "next/link";
import { SectionMark } from "@/components/ui/section-mark";

const programs = [
  {
    name: "Elyst AI Circle",
    who: "For professionals who want to stay ahead of AI",
    image: "/images/programs/circle.webp",
    href: "/circle",
    surface: "bg-emerald",
    dark: true,
  },
  {
    name: "AI for Work",
    who: "The deep-dive program for professionals",
    image: "/images/programs/ai-for-work.webp",
    surface: "bg-surface-dark-2",
    dark: true,
  },
  {
    name: "AI Yathra",
    who: "For working professionals and career switchers",
    image: "/images/programs/ai-yathra.webp",
    surface: "bg-surface-accent-soft",
    dark: false,
  },
  {
    name: "AI for Juniors",
    who: "For school students, Classes 5 to 10",
    image: "/images/programs/ai-junior.webp",
    surface: "bg-surface-light",
    dark: false,
  },
] as const;

function ProgramCard({ program, index }: { program: (typeof programs)[number]; index: number }) {
  const card = (
    <article
      className={`group flex h-full min-h-[24rem] w-full flex-col overflow-hidden rounded-card border border-border shadow-card transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:shadow-card-hover motion-reduce:transition-none ${program.surface} ${program.dark ? "text-fg-on-dark" : "text-fg"}`}
    >
      <div className="relative aspect-[1.18] shrink-0 overflow-hidden border-b border-border">
        <Image
          src={program.image}
          alt={program.name}
          fill
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          sizes="(min-width: 1280px) 260px, (min-width: 640px) 45vw, 100vw"
        />
        <span className="absolute left-4 top-4 bg-bg/90 px-2 py-1 font-display text-[length:var(--text-micro)] font-bold uppercase tracking-[var(--tracking-label)] text-fg">
          0{index + 1} / archive
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display font-extrabold leading-tight" style={{ fontSize: "var(--text-h3)" }}>
          {program.name}
        </h3>
        <div className={`mt-4 h-px w-full ${program.dark ? "bg-white/20" : "bg-border"}`} />
        <p className={`mt-4 max-w-[18rem] ${program.dark ? "text-fg-on-dark/75" : "text-fg-2"}`} style={{ fontSize: "var(--text-small)", lineHeight: 1.45 }}>
          {program.who}
        </p>
      </div>
    </article>
  );

  return "href" in program ? (
    <Link href={program.href} className="block h-full rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2">
      {card}
    </Link>
  ) : (
    card
  );
}

export default function ProgramsHistory() {
  return (
    <section id="programs" className="bg-bg" style={{ padding: "var(--section-py) var(--section-px)" }}>
      <div className="mx-auto max-w-7xl">
        <SectionMark>History</SectionMark>
        <h2 className="mt-6 text-fg" style={{ fontSize: "var(--text-h2)" }}>
          Programs we have run.
        </h2>

        <div className="mt-10 grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {programs.map((program, index) => (
            <ProgramCard key={program.name} program={program} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
