import {
  Baby,
  Droplets,
  GraduationCap,
  HeartHandshake,
  MessagesSquare,
  Puzzle,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { WHY_US, type WhyIcon } from "@/lib/constants";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem, FloatingButterfly } from "./ScrollAnimations";
import { Heart, Wave } from "./illustrations/Decor";

const ICONS: Record<WhyIcon, LucideIcon> = {
  shield: ShieldCheck,
  heart: HeartHandshake,
  sparkles: Sparkles,
  graduation: GraduationCap,
  droplets: Droplets,
  baby: Baby,
  puzzle: Puzzle,
  message: MessagesSquare,
};

export function WhyChooseUs() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="relative bg-pink-mist pb-24 pt-20 sm:pb-28 sm:pt-24">
      <Wave className="absolute -top-px left-0 h-10 w-full sm:h-14" fill="#FFEFD2" flip />
      <Wave className="absolute -bottom-px left-0 h-10 w-full sm:h-14" fill="#FFEFD2" />
      <FloatingButterfly className="left-[6%] top-24 hidden h-10 w-11 md:block" wing="#6AB0AF" inner="#FFD27A" />
      <div className="container-page relative">
        <SectionHeading
          id="why-title"
          eyebrow="Why Parents Choose Us"
          eyebrowClass="bg-white"
          title={
            <>
              Little Hearts, <span className="text-pink-dark">Happy Parents.</span>
            </>
          }
          lead="What families value most about Mystic Icons Great Minds — in their own words and ours."
        />

        <RevealGroup as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {WHY_US.map((w, i) => {
            const Icon = ICONS[w.icon];
            const featured = Boolean(w.mentions);
            return (
              <RevealItem as="li" key={w.title} className={featured ? "lg:col-span-3" : "lg:col-span-2"}>
                <div
                  className={`group flex h-full flex-col rounded-[1.75rem] border-2 border-ink p-6 transition-transform duration-300 hover:-translate-y-1 ${
                    featured ? (i === 0 ? "bg-teal" : "bg-pink") : "bg-white"
                  } shadow-[var(--shadow-pop)]`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-ink transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 ${
                        featured ? "bg-white" : i % 2 ? "bg-pink-light" : "bg-teal-light"
                      }`}
                      aria-hidden="true"
                    >
                      <Icon className="h-7 w-7" />
                    </span>
                    {w.mentions && (
                      <span className="rounded-full border-2 border-ink bg-white px-3 py-1 text-sm font-extrabold text-ink">
                        Mentioned in {w.mentions} reviews
                      </span>
                    )}
                  </div>
                  <h3 className={`mt-5 font-display font-bold ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>{w.title}</h3>
                  <p className={`mt-2 ${featured ? "text-lg font-semibold text-ink" : "text-ink-2"}`}>{w.text}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
        <p className="mt-5 text-center text-sm text-ink-3">
          Review mention counts are based on themes in the school&apos;s Google reviews and are not a
          percentage of all reviews.
        </p>

        <Reveal className="mt-14">
          <blockquote className="relative mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] border-2 border-ink bg-teal px-6 py-10 text-center shadow-[var(--shadow-pop)] sm:px-14 sm:py-12">
            <Heart className="mx-auto mb-4 w-12 animate-float" fill="#FA699E" />
            <p className="font-display text-2xl font-semibold leading-snug text-ink sm:text-[2rem]">
              “Because every parent deserves peace of mind, and every child deserves a happy beginning.”
            </p>
            <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-teal-light" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-12 -right-8 h-36 w-36 rounded-full bg-pink-light" aria-hidden="true" />
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
