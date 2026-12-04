import { CheckCircle2 } from "lucide-react";
import { PROGRAMS, type Program } from "@/lib/constants";
import { EnquiryButton } from "./ui/EnquiryButton";
import { SectionHeading } from "./ui/SectionHeading";
import { RevealGroup, RevealItem } from "./ScrollAnimations";
import { ProgramArt } from "./illustrations/ProgramArt";
import { Sparkle, Star } from "./illustrations/Decor";

const ACCENTS: Record<Program["accent"], { top: string; chip: string; btn: "teal" | "pink" | "primary"; dot: string }> = {
  teal: { top: "bg-teal", chip: "bg-teal-light", btn: "primary", dot: "bg-teal" },
  pink: { top: "bg-pink", chip: "bg-pink-light", btn: "primary", dot: "bg-pink" },
  cream: { top: "bg-cream-deep", chip: "bg-cream-soft", btn: "primary", dot: "bg-sun" },
};

export function Programs() {
  return (
    <section id="programs" aria-labelledby="programs-title" className="relative bg-cream-soft py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-full dotted-bg opacity-50" aria-hidden="true" />
      <div className="container-page relative">
        <SectionHeading
          id="programs-title"
          eyebrow="Our Programs"
          eyebrowClass="bg-pink-light"
          title={
            <>
              Little Learners, <span className="text-teal-dark">Big Possibilities!</span>
            </>
          }
          lead="Three caring programs designed around how young children learn best — by exploring, playing and growing together."
        />

        <RevealGroup className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((p, idx) => {
            const a = ACCENTS[p.accent];
            return (
              <RevealItem as="article" key={p.id} className="h-full">
                <div
                  className="card group relative flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_0_0_#171717]"
                  aria-labelledby={`program-${p.id}`}
                >
                  <div className={`relative px-6 pb-2 pt-6 ${a.top} border-b-2 border-ink`}>
                    <ProgramArt id={p.id} className="mx-auto h-36 w-full max-w-[260px]" />
                    <Star className="absolute right-5 top-4 w-6 animate-twinkle" style={{ animationDelay: `${-idx}s` }} />
                    <Sparkle className="absolute left-5 top-10 w-4 animate-twinkle" fill="#fff" style={{ animationDelay: `${-idx - 1.2}s` }} />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 id={`program-${p.id}`} className="font-display text-2xl font-bold sm:text-[1.65rem]">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-ink-2">{p.description}</p>
                    <ul className="mt-5 grid gap-2.5">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 font-semibold text-ink">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-dark" aria-hidden="true" />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-7">
                      <EnquiryButton program={p.id} variant={a.btn} className="w-full">
                        {p.cta}
                      </EnquiryButton>
                    </div>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
